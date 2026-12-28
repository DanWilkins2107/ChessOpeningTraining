import type { ExerciseStatus } from '../../../../../../shared/ExerciseStatus/ExerciseStatus';
import { lineStatus } from '../../shared/lineStatus/lineStatus';
import { maxConfidence } from '../../../../../../shared/maxConfidence/maxConfidence';
import type { CombinedMoveTrees } from '../../../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import { otherSide } from '../../../../../../shared/otherSide/otherSide';
import { quizzedConfidences } from '../../../../../../shared/quizzedConfidences/quizzedConfidences';
import type { Side } from '../../../../../../shared/Side/Side';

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
