import type { PlacedPiece } from '../../../placedPiece/placedPiece';

export const squareLabel = (square: string, piece?: PlacedPiece['piece']) =>
  piece === undefined ? square : `${square}, ${piece.name}`;
