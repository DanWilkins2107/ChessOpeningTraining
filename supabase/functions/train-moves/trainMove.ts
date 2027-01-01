import type { Sql } from 'https://deno.land/x/postgresjs@v3.4.7/mod.js';
import { isOwnMove } from './isOwnMove.ts';
import { savedTreeHoldsPath } from './savedTreeHoldsPath.ts';
import type { TrainingEvent } from './trainingEvent.ts';

export type TrainMoveResult = 'recorded' | 'moveNotFound';

export function trainMove(
  sql: Sql,
  userId: string,
  event: TrainingEvent,
): Promise<TrainMoveResult> {
  return sql.begin(async (tx) => {
    if (!(await savedTreeHoldsPath(tx, userId, event))) return 'moveNotFound';

    await tx`
      insert into public.training_events (owner_id, side, position, san, correct, day)
      values (${userId}, ${event.side}, ${event.position}, ${event.san}, ${event.correct}, ${event.day})`;

    if (isOwnMove(event)) {
      await tx`
        insert into public.training_days (owner_id, day, moves_trained)
        values (${userId}, ${event.day}, 1)
        on conflict (owner_id, day) do update
          set moves_trained = training_days.moves_trained + 1`;
    }
    return 'recorded';
  });
}
