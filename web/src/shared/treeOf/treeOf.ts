// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { CombinedMoveTrees } from '../CombinedMoveTrees/CombinedMoveTrees';
import type { Exercise } from '../Exercise/Exercise';
import type { MoveNode } from '../MoveNode/MoveNode';

export const treeOf = (
  trees: CombinedMoveTrees[],
  { side, startFen }: Exercise,
): MoveNode[] => {
  const sharing = trees.find((candidate) => candidate.startFen === startFen);
  if (!sharing) throw new Error(`No move trees start from ${startFen}`);
  return sharing[side];
};
