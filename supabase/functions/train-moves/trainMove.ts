import type { Sql } from 'https://deno.land/x/postgresjs@v3.4.7/mod.js';
import { isOwnMove } from './isOwnMove.ts';
import type { TrainingEvent } from './trainingEvent.ts';

export type TrainMoveResult = 'recorded' | 'moveNotFound';

export function trainMove(
  sql: Sql,
  userId: string,
  event: TrainingEvent,
): Promise<TrainMoveResult> {
  return sql.begin(async (tx) => {
    if (!(await inSavedTree(tx, userId, event))) return 'moveNotFound';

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

// Whether one of the user's trees for the side holds the path. A path in the combined trees is always in a single
// tree, since combining only merges moves with the same path.
async function inSavedTree(sql: Sql, userId: string, event: TrainingEvent) {
  const { path } = event;
  const [{ found }] = await sql`
    with recursive walk (depth, nodes) as (
      select 0, moves from public.move_trees
      where owner_id = ${userId} and side = ${event.side}
      union all
      select walk.depth + 1, node -> 'children'
      from walk, jsonb_array_elements(walk.nodes) as node
      where walk.depth < ${path.length} and node ->> 'san' = (${path}::text[])[walk.depth + 1]
    )
    select exists (select from walk where depth = ${path.length}) as found`;
  return found === true;
}
