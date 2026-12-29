import { Chess } from 'chess.ts';

/** The FEN letter of the piece on a square. */
export function pieceLetterOn(fen: string, square: string): string | undefined {
  const piece = new Chess(fen).get(square);
  if (!piece) return undefined;
  return piece.color === 'w' ? piece.type.toUpperCase() : piece.type;
}
