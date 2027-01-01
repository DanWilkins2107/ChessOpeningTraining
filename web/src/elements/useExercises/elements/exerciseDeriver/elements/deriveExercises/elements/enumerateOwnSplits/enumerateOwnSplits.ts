import { branchingPaths } from '../../shared/branchingPaths/branchingPaths.ts';
import type { Exercise } from '../../../../../../../../shared/Exercise/Exercise.ts';
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode.ts';
import type { Side } from '../../../../../../../../shared/Side/Side.ts';
import { whoseMove } from '../../../../../../../../shared/whoseMove/whoseMove.ts';

export const enumerateOwnSplits = (
  side: Side,
  tree: MoveNode[],
  startFen: string,
): Exercise[] =>
  branchingPaths(tree)
    .filter((path) => whoseMove(side, startFen, path.length) === 'own')
    .map((path) => ({ type: 'ownSplit', side, startFen, path }));
