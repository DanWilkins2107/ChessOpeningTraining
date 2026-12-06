// fallow-ignore-file unused-file -- 7ac03f3f 2027-01-29 landed ahead of training events (7ac03f3f), its first consumer.
import type { Chess } from 'chess.ts';

// FEN without the move counters. The en passant square stays only when a
// capture can use it, so transpositions share a key.
export function positionKey(chess: Chess): string {
  const [board, turn, castling, enPassant] = chess.fen().split(' ');
  const canCapture = chess
    .moves({ verbose: true })
    .some((move) => move.flags.includes('e'));
  return [board, turn, castling, canCapture ? enPassant : '-'].join(' ');
}
