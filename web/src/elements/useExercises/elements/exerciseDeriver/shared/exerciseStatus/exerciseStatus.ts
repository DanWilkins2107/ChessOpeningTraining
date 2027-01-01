import type { CombinedMoveTrees } from '../../../../../../shared/CombinedMoveTrees/CombinedMoveTrees.ts';
import type { Exercise } from '../../../../../../shared/Exercise/Exercise.ts';
import type { ExerciseStatus } from '../../../../../../shared/ExerciseStatus/ExerciseStatus.ts';
import { lineStatus } from './shared/lineStatus/lineStatus.ts';
import { otherColourStatus } from './elements/otherColourStatus/otherColourStatus.ts';
import { ownSplitStatus } from './elements/ownSplitStatus/ownSplitStatus.ts';
import { splitStatus } from './elements/splitStatus/splitStatus.ts';

export function exerciseStatus(
  trees: CombinedMoveTrees,
  { type, side, path }: Exercise,
): ExerciseStatus {
  const { startFen, [side]: tree } = trees;
  switch (type) {
    case 'line':
      return lineStatus(side, tree, path, startFen);
    case 'split':
      return splitStatus(side, tree, path, startFen);
    case 'ownSplit':
      return ownSplitStatus(side, tree, path, startFen);
    case 'otherColour':
      return otherColourStatus(side, trees, path);
  }
}
