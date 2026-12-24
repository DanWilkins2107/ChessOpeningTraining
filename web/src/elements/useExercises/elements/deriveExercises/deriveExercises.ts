// fallow-ignore-file unused-file -- 74a47fb0 2027-01-29 landed ahead of the line picker (cbef563b), its first consumer.
import { enumerateLines } from './elements/enumerateLines/enumerateLines';
import { enumerateOtherColour } from './elements/enumerateOtherColour/enumerateOtherColour';
import { enumerateOwnSplits } from './elements/enumerateOwnSplits/enumerateOwnSplits';
import { enumerateSplits } from './elements/enumerateSplits/enumerateSplits';
import type { Exercise } from '../../../../shared/Exercise/Exercise';
import type { ExerciseStatus } from '../../../../shared/ExerciseStatus/ExerciseStatus';
import { lineStatus } from './shared/lineStatus/lineStatus';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { otherColourStatus } from './elements/otherColourStatus/otherColourStatus';
import { ownSplitStatus } from './elements/ownSplitStatus/ownSplitStatus';
import { splitStatus } from './elements/splitStatus/splitStatus';
import { Side } from '../../../../shared/Side/Side';

type Trees = Record<Side, MoveNode[]>;

export const deriveExercises = (
  trees: Trees,
): (Exercise & { status: ExerciseStatus })[] =>
  Object.values(Side).flatMap((side) => [
    ...enumerateLines(side, trees[side]).map((exercise) => ({
      ...exercise,
      status: lineStatus(side, trees[side], exercise.path),
    })),
    ...enumerateSplits(side, trees[side]).map((exercise) => ({
      ...exercise,
      status: splitStatus(side, trees[side], exercise.path),
    })),
    ...enumerateOwnSplits(side, trees[side]).map((exercise) => ({
      ...exercise,
      status: ownSplitStatus(side, trees[side], exercise.path),
    })),
    ...enumerateOtherColour(side, trees[side]).map((exercise) => ({
      ...exercise,
      status: otherColourStatus(side, trees, exercise.path),
    })),
  ]);
