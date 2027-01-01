import { branchingPaths } from '../../shared/branchingPaths/branchingPaths.ts';
import type { Exercise } from '../../../../../../../../shared/Exercise/Exercise.ts';
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode.ts';
import { normaliseStartFen } from '../../../../../../../../shared/normaliseStartFen/normaliseStartFen.ts';
import type { Side } from '../../../../../../../../shared/Side/Side.ts';
import { whoseMove } from '../../../../../../../../shared/whoseMove/whoseMove.ts';

export const enumerateSplits = (
  side: Side,
  tree: MoveNode[],
  startFen: string,
): Exercise[] => {
  // From the normal start, White's first moves aren't a split for Black. From a custom start, the opponent's are.
  const splitsAtStart = startFen !== normaliseStartFen();
  return branchingPaths(tree)
    .filter((path) => path.length > 0 || splitsAtStart)
    .filter((path) => whoseMove(side, startFen, path.length) === 'opponent')
    .map((path) => ({ type: 'split', side, startFen, path }));
};
