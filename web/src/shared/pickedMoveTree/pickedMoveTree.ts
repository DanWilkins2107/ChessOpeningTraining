import {
  ENDGAMES,
  OPENINGS,
} from '../readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { PICKED_MOVE_TREE_PARAM } from './pickedMoveTree.constants';

export const pickedMoveTree = (params: URLSearchParams) =>
  [...OPENINGS, ...ENDGAMES].find(
    ({ id }) => id === params.get(PICKED_MOVE_TREE_PARAM),
  );
