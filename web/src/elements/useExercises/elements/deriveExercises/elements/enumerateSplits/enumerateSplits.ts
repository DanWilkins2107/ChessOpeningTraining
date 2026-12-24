// fallow-ignore-file unused-file -- d57ac799 2027-01-29 landed ahead of deriveExercises (74a47fb0), its first consumer.
import { branchingPaths } from '../../shared/branchingPaths/branchingPaths';
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { Side } from '../../../../../../shared/Side/Side';

export const enumerateSplits = (side: Side, tree: MoveNode[]): Exercise[] => {
  const opponentParity = side === Side.White ? 1 : 0;
  return branchingPaths(tree)
    .filter((path) => path.length > 0 && path.length % 2 === opponentParity)
    .map((path) => ({ type: 'split', side, path }));
};
