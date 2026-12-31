import type { CombinedMoveTrees } from '../../../../../../shared/CombinedMoveTrees/CombinedMoveTrees.ts';
import type { DerivedExercise } from '../../shared/DerivedExercise/DerivedExercise.ts';
import { enumerateLines } from './elements/enumerateLines/enumerateLines.ts';
import { enumerateOtherColour } from './elements/enumerateOtherColour/enumerateOtherColour.ts';
import { enumerateOwnSplits } from './elements/enumerateOwnSplits/enumerateOwnSplits.ts';
import { enumerateSplits } from './elements/enumerateSplits/enumerateSplits.ts';
import { exerciseStatus } from '../../shared/exerciseStatus/exerciseStatus.ts';
import { Side } from '../../../../../../shared/Side/Side.ts';

export const deriveExercises = (
  combined: CombinedMoveTrees[],
): DerivedExercise[] => combined.flatMap(exercisesFrom);

const exercisesFrom = (trees: CombinedMoveTrees): DerivedExercise[] =>
  Object.values(Side)
    .flatMap((side) => {
      const { startFen, [side]: tree } = trees;
      return [
        ...enumerateLines(side, tree, startFen),
        ...enumerateSplits(side, tree, startFen),
        ...enumerateOwnSplits(side, tree, startFen),
        ...enumerateOtherColour(side, tree, startFen),
      ];
    })
    .map((exercise) => ({
      ...exercise,
      status: exerciseStatus(trees, exercise),
    }));
