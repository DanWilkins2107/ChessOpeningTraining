import { combineMoveTrees } from '../../../../../../../../elements/combineMoveTrees/combineMoveTrees';
import { confidenceAttacher } from '../../../../../../../../shared/confidenceAttacher/confidenceAttacher';
import type { ChosenMoveTree } from '../../../../../../../../shared/ChosenMoveTree/ChosenMoveTree';
import type { Confidence } from '../../../../../../../../shared/Confidence/Confidence';
import { confidencePercent } from '../../../../../../../../shared/confidencePercent/confidencePercent';
import type { LearnedPercents } from '../../../../shared/LearnedPercents/LearnedPercents';

export function learnedPercents(
  moveTrees: ChosenMoveTree[],
  confidences: Confidence[],
): LearnedPercents {
  // Each tree is combined on its own, so they stay apart and in order.
  const treesWithConfidences = confidenceAttacher(
    moveTrees.flatMap((moveTree) => combineMoveTrees([moveTree])),
  )(confidences);
  return new Map(
    moveTrees.map(({ id, side }, index) => {
      const { startFen, [side]: moves } = treesWithConfidences[index];
      const percent =
        moves.length === 0
          ? null
          : confidencePercent([{ side, startFen, moves }]);
      return [id, percent];
    }),
  );
}
