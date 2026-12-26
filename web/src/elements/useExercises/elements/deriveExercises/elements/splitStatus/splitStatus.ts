// fallow-ignore-file unused-file -- 93363d1c 2027-01-29 landed ahead of deriveExercises (74a47fb0), its first consumer.
import { allMovesStatus } from '../../shared/allMovesStatus/allMovesStatus';
import type { ExerciseStatus } from '../../../../../../shared/ExerciseStatus/ExerciseStatus';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import type { Side } from '../../../../../../shared/Side/Side';

export const splitStatus = (
  side: Side,
  tree: MoveNode[],
  path: string[],
  startFen: string,
): ExerciseStatus => allMovesStatus(side, tree, path, startFen, 'opponent');
