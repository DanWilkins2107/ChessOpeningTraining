import { Chess } from 'chess.ts';
import { BITS } from 'chess.ts/dist/constants.js';
import {
  generateMoves,
  isKingAttacked,
  makeMove,
} from 'chess.ts/dist/state.js';

export function positionKey(fen: string): string {
  const [board, turn, castling, enPassant] = fen.split(' ');
  const keepsEnPassant = enPassant !== '-' && canCaptureEnPassant(fen);
  return [board, turn, castling, keepsEnPassant ? enPassant : '-'].join(' ');
}

// Checks only the en passant moves, as chess.moves() is slow.
function canCaptureEnPassant(fen: string): boolean {
  const { state } = new Chess(fen);
  return generateMoves(state, { legal: false }).some(
    (move) =>
      (move.flags & BITS.EP_CAPTURE) !== 0 &&
      !isKingAttacked(makeMove(state, move), state.turn),
  );
}
