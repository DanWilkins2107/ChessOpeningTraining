import { allMovesStatus } from '../../shared/allMovesStatus/allMovesStatus.ts';
import type { ExerciseStatus } from '../../../../../../../../shared/ExerciseStatus/ExerciseStatus.ts';
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode.ts';
import type { Side } from '../../../../../../../../shared/Side/Side.ts';

export const splitStatus = (
  side: Side,
  tree: MoveNode[],
  path: string[],
  startFen: string,
): ExerciseStatus => allMovesStatus(side, tree, path, startFen, 'opponent');
