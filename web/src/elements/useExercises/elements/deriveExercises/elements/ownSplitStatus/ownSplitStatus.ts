// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the line picker, which uses it through deriveExercises.
import { allMovesStatus } from '../../shared/allMovesStatus/allMovesStatus';
import type { ExerciseStatus } from '../../../../../../shared/ExerciseStatus/ExerciseStatus';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import type { Side } from '../../../../../../shared/Side/Side';

export const ownSplitStatus = (
  side: Side,
  tree: MoveNode[],
  path: string[],
  startFen: string,
): ExerciseStatus => allMovesStatus(side, tree, path, startFen, 'own');
