// fallow-ignore-file unused-file -- d2b97713 2027-01-29 landed ahead of deriveExercises (74a47fb0), its first consumer.
import type { ExerciseStatus } from '../../../../../../shared/ExerciseStatus/ExerciseStatus';
import { maxConfidence } from '../../../../../../shared/maxConfidence/maxConfidence';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { ownConfidences } from '../../../../../../shared/ownConfidences/ownConfidences';
import { Side } from '../../../../../../shared/Side/Side';

export const lineStatus = (
  side: Side,
  tree: MoveNode[],
  path: string[],
): ExerciseStatus => {
  const own = ownConfidences(side, tree, path);
  // A line that asks nothing counts as finished, so the splits on it can start.
  if (own.at(-1) === 0) return 'unseen';
  // White's moves are the odd plies, black's the even ones.
  const ownMax = maxConfidence(side === Side.White ? 1 : 2, side);
  return own.every((confidence) => confidence === ownMax)
    ? 'finished'
    : 'active';
};
