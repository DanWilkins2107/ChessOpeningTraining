import type { CombinedMoveTrees } from '../../../../shared/CombinedMoveTrees/CombinedMoveTrees.ts';
import { enumerateLines } from './elements/enumerateLines/enumerateLines.ts';
import { enumerateOtherColour } from './elements/enumerateOtherColour/enumerateOtherColour.ts';
import { enumerateOwnSplits } from './elements/enumerateOwnSplits/enumerateOwnSplits.ts';
import { enumerateSplits } from './elements/enumerateSplits/enumerateSplits.ts';
import type { Exercise } from '../../../../shared/Exercise/Exercise.ts';
import type { ExerciseStatus } from '../../../../shared/ExerciseStatus/ExerciseStatus.ts';
import { lineStatus } from './shared/lineStatus/lineStatus.ts';
import { otherColourStatus } from './elements/otherColourStatus/otherColourStatus.ts';
import { ownSplitStatus } from './elements/ownSplitStatus/ownSplitStatus.ts';
import { splitStatus } from './elements/splitStatus/splitStatus.ts';
import { Side } from '../../../../shared/Side/Side.ts';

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
