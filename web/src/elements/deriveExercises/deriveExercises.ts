// fallow-ignore-file unused-file -- 74a47fb0 2027-01-29 landed ahead of the line picker (cbef563b), its first consumer.
import { enumerateLines } from '../enumerateLines/enumerateLines';
import { enumerateOtherColour } from '../enumerateOtherColour/enumerateOtherColour';
import { enumerateOwnSplits } from '../enumerateOwnSplits/enumerateOwnSplits';
import { enumerateSplits } from '../enumerateSplits/enumerateSplits';
import type { Exercise } from '../Exercise/Exercise';
import type { ExerciseStatus } from '../ExerciseStatus/ExerciseStatus';
import { lineStatus } from '../lineStatus/lineStatus';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { otherColourStatus } from '../otherColourStatus/otherColourStatus';
import { ownSplitStatus } from '../ownSplitStatus/ownSplitStatus';
import { splitStatus } from '../splitStatus/splitStatus';
import { Side } from '../../shared/Side/Side';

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
