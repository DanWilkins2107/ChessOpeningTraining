// fallow-ignore-file unused-file -- 74a47fb0 2027-01-29 landed ahead of the line picker (cbef563b), its first consumer.
import type { CombinedMoveTrees } from '../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import { enumerateLines } from './elements/enumerateLines/enumerateLines';
import { enumerateOtherColour } from './elements/enumerateOtherColour/enumerateOtherColour';
import { enumerateOwnSplits } from './elements/enumerateOwnSplits/enumerateOwnSplits';
import { enumerateSplits } from './elements/enumerateSplits/enumerateSplits';
import type { Exercise } from '../../../../shared/Exercise/Exercise';
import type { ExerciseStatus } from '../../../../shared/ExerciseStatus/ExerciseStatus';
import { lineStatus } from './shared/lineStatus/lineStatus';
import { otherColourStatus } from './elements/otherColourStatus/otherColourStatus';
import { ownSplitStatus } from './elements/ownSplitStatus/ownSplitStatus';
import { splitStatus } from './elements/splitStatus/splitStatus';
import { Side } from '../../../../shared/Side/Side';

type Derived = Exercise & { status: ExerciseStatus };

export const deriveExercises = (combined: CombinedMoveTrees[]): Derived[] =>
  combined.flatMap(exercisesFrom);

const exercisesFrom = (trees: CombinedMoveTrees): Derived[] =>
  Object.values(Side).flatMap((side) => {
    const { startFen, [side]: tree } = trees;
    return [
      ...enumerateLines(side, tree, startFen).map((exercise) => ({
        ...exercise,
        status: lineStatus(side, tree, exercise.path, startFen),
      })),
      ...enumerateSplits(side, tree, startFen).map((exercise) => ({
        ...exercise,
        status: splitStatus(side, tree, exercise.path, startFen),
      })),
      ...enumerateOwnSplits(side, tree, startFen).map((exercise) => ({
        ...exercise,
        status: ownSplitStatus(side, tree, exercise.path, startFen),
      })),
      ...enumerateOtherColour(side, tree, startFen).map((exercise) => ({
        ...exercise,
        status: otherColourStatus(side, trees, exercise.path),
      })),
    ];
  });
