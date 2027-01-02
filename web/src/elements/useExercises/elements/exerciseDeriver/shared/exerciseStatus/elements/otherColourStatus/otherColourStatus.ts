import type { ExerciseStatus } from '../../../../../../../../shared/ExerciseStatus/ExerciseStatus.ts';
import { lineStatus } from '../../shared/lineStatus/lineStatus.ts';
import { maxConfidence } from '../../../../../../../../shared/maxConfidence/maxConfidence.ts';
import type { CombinedMoveTrees } from '../../../../../../../../shared/CombinedMoveTrees/CombinedMoveTrees.ts';
import { otherSide } from '../../../../../../../../shared/otherSide/otherSide.ts';
import { quizzedConfidences } from '../../../../../../../../shared/quizzedConfidences/quizzedConfidences.ts';
import type { Side } from '../../../../../../../../shared/Side/Side.ts';

export const otherColourStatus = (
  side: Side,
  trees: CombinedMoveTrees,
  path: string[],
): ExerciseStatus => {
  const { startFen } = trees;
  const yourSide = otherSide(side);
  if (lineStatus(yourSide, trees[yourSide], path, startFen) === 'unseen')
    return 'unseen';
  const opponentMax = maxConfidence('opponent');
  return quizzedConfidences(side, trees[side], path, startFen).every(
    (confidence) => confidence === opponentMax,
  )
    ? 'finished'
    : 'active';
};
