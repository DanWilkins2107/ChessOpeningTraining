import { findMoveNode } from '../../../../../../../../../../shared/findMoveNode/findMoveNode';
import type { ReadyMadeMoveTree } from '../../../../../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import type { useWalkthrough } from '../../../../../../shared/useWalkthrough/useWalkthrough';

type Walkthrough = ReturnType<typeof useWalkthrough>;

export function reasonFor(
  tree: ReadyMadeMoveTree,
  { moves, nextMove }: Walkthrough,
) {
  return (
    findMoveNode(tree.moves, [...moves, nextMove])?.comment ??
    'Follow the arrow.'
  );
}
