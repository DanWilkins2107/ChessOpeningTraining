// fallow-ignore-file unused-file -- d57ac799 2027-01-29 landed ahead of deriveExercises (74a47fb0), its first consumer.
import { branchingPaths } from '../../shared/branchingPaths/branchingPaths';
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { normaliseStartFen } from '../../../../../../shared/normaliseStartFen/normaliseStartFen';
import type { Side } from '../../../../../../shared/Side/Side';
import { whoseMove } from '../../../../../../shared/whoseMove/whoseMove';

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
