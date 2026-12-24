import type { Chess } from 'chess.ts';

export function positionKey(chess: Chess): string {
  const [board, turn, castling, enPassant] = chess.fen().split(' ');
  const canCapture = chess
    .moves({ verbose: true })
    .some((move) => move.flags.includes('e'));
  return [board, turn, castling, canCapture ? enPassant : '-'].join(' ');
}
