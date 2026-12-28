import type { Chess } from 'chess.ts';

export function positionKey(chess: Chess): string {
  const [board, turn, castling, enPassant] = chess.fen().split(' ');
  const canCapture =
    // Listing the moves is slow, so only when there may be a capture.
    enPassant !== '-' &&
    chess.moves({ verbose: true }).some((move) => move.flags.includes('e'));
  return [board, turn, castling, canCapture ? enPassant : '-'].join(' ');
}
