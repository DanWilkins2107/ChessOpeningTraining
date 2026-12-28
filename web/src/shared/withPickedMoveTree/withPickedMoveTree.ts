import { PICKED_MOVE_TREE_PARAM } from '../pickedMoveTree/pickedMoveTree.constants';
import type { ReadyMadeMoveTree } from '../readyMadeMoveTrees/readyMadeMoveTrees.constants';

export const withPickedMoveTree = (
  path: string,
  tree: ReadyMadeMoveTree | undefined,
) => (tree ? `${path}?${PICKED_MOVE_TREE_PARAM}=${tree.id}` : path);
