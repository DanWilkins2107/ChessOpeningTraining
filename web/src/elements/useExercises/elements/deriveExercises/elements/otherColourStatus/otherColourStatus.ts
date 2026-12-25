// fallow-ignore-file unused-file -- 54cd9fe5 2027-01-29 landed ahead of deriveExercises (74a47fb0), its first consumer.
import type { ExerciseStatus } from '../../../../../../shared/ExerciseStatus/ExerciseStatus';
import { lineStatus } from '../../shared/lineStatus/lineStatus';
import { maxConfidence } from '../../../../../../shared/maxConfidence/maxConfidence';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { otherSide } from '../../../../../../shared/otherSide/otherSide';
import { quizzedConfidences } from '../../../../../../shared/quizzedConfidences/quizzedConfidences';
import { Side } from '../../../../../../shared/Side/Side';

export const otherColourStatus = (
  side: Side,
  trees: Record<Side, MoveNode[]>,
  path: string[],
): ExerciseStatus => {
  const yourSide = otherSide(side);
  if (lineStatus(yourSide, trees[yourSide], path) === 'unseen') return 'unseen';
  const opponentParity = side === Side.White ? 1 : 0;
  const opponentMax = maxConfidence(opponentParity + 1, side);
  return quizzedConfidences(side, trees[side], path).every(
    (confidence) => confidence === opponentMax,
  )
    ? 'finished'
    : 'active';
};
