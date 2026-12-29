import {
  ENDGAMES,
  OPENINGS,
} from '../readyMadeMoveTrees/readyMadeMoveTrees.constants';

export const readyMadeMoveTree = (id: string | null | undefined) =>
  [...OPENINGS, ...ENDGAMES].find((tree) => tree.id === id);
