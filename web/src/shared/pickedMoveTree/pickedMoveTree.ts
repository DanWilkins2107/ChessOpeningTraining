import { readyMadeMoveTree } from '../readyMadeMoveTree/readyMadeMoveTree';
import { PICKED_MOVE_TREE_PARAM } from './pickedMoveTree.constants';

/** The ready-made move tree the URL names, if there is one with that ID. */
export const pickedMoveTree = (params: URLSearchParams) =>
  readyMadeMoveTree(params.get(PICKED_MOVE_TREE_PARAM));
