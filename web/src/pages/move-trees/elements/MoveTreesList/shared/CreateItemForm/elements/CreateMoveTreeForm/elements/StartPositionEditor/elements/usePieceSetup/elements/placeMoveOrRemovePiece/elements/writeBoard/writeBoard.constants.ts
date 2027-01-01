import { PIECES } from '../../../../../../../../../../../../../../../../shared/pieces/pieces.constants';

export const PIECE_LETTERS = new Map(
  Object.entries(PIECES).map(([letter, piece]) => [piece, letter]),
);
