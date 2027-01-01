import type { Chess } from 'chess.ts';

export function canCaptureEnPassantFrom(chess: Chess, square: string): boolean {
  return chess
    .moves({ square, verbose: true })
    .some((move) => move.flags.includes('e'));
}
