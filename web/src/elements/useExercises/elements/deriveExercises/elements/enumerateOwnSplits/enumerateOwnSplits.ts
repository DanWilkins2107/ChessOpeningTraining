// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the line picker, which uses it through deriveExercises.
import { branchingPaths } from '../../shared/branchingPaths/branchingPaths';
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import type { Side } from '../../../../../../shared/Side/Side';
import { whoseMove } from '../../../../../../shared/whoseMove/whoseMove';

export const enumerateOwnSplits = (
  side: Side,
  tree: MoveNode[],
  startFen: string,
): Exercise[] =>
  branchingPaths(tree)
    .filter((path) => whoseMove(side, startFen, path.length) === 'own')
    .map((path) => ({ type: 'ownSplit', side, startFen, path }));
