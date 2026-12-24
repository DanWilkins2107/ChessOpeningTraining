// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the line picker, which uses it through deriveExercises.
import { branchingPaths } from '../../shared/branchingPaths/branchingPaths';
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { Side } from '../../../../../../shared/Side/Side';

export const enumerateOwnSplits = (
  side: Side,
  tree: MoveNode[],
): Exercise[] => {
  const ownParity = side === Side.White ? 0 : 1;
  return branchingPaths(tree)
    .filter((path) => path.length % 2 === ownParity)
    .map((path) => ({ type: 'ownSplit', side, path }));
};
