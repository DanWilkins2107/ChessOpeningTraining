import type { CombinedMoveTrees } from '../CombinedMoveTrees/CombinedMoveTrees.ts';
import type { Exercise } from '../Exercise/Exercise.ts';
import type { MoveNode } from '../MoveNode/MoveNode.ts';

export const treeOf = (
  trees: CombinedMoveTrees[],
  { side, startFen }: Exercise,
): MoveNode[] => {
  const sharing = trees.find((candidate) => candidate.startFen === startFen);
  if (!sharing) throw new Error(`No move trees start from ${startFen}`);
  return sharing[side];
};
