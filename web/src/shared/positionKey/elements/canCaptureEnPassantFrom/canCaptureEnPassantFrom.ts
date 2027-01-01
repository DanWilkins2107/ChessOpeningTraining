import type { Chess } from 'chess.ts';

export function canCaptureEnPassantFrom(chess: Chess, square: string): boolean {
  // One square only, as listing every legal move takes seconds over all of a user's move trees.
  return chess
    .moves({ square, verbose: true })
    .some((move) => move.flags.includes('e'));
}
