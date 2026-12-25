// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { Chess } from 'chess.ts';
import { positionKey } from '../../../../shared/positionKey/positionKey';
import type { TrainedMove } from '../../../../shared/TrainedMove/TrainedMove';

// The body train-moves takes (trainingEventSchema in supabase/functions/train-moves/trainingEvent.ts).
export type TrainingEvent = Omit<TrainedMove, 'startFen'> & {
  moveTreeId: string;
  position: string;
  san: string;
  day: string;
};

export function trainingEvent(
  { startFen, ...move }: TrainedMove,
  moveTreeId: string,
  day: string,
): TrainingEvent {
  const san = move.path.at(-1);
  if (san === undefined) throw new Error('A trained move needs a path');
  const chess = new Chess(startFen);
  for (const played of move.path.slice(0, -1)) {
    if (chess.move(played) === null) {
      throw new Error(`${played} is illegal from ${positionKey(chess)}`);
    }
  }
  return { ...move, moveTreeId, position: positionKey(chess), san, day };
}
