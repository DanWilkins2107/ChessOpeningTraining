import {
  ENDGAMES,
  OPENINGS,
} from '../readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { PICKED_MOVE_TREE_PARAM } from './pickedMoveTree.constants';

/** The ready-made move tree the URL names, if there is one with that ID. */
export const pickedMoveTree = (params: URLSearchParams) =>
  [...OPENINGS, ...ENDGAMES].find(
    ({ id }) => id === params.get(PICKED_MOVE_TREE_PARAM),
  );
