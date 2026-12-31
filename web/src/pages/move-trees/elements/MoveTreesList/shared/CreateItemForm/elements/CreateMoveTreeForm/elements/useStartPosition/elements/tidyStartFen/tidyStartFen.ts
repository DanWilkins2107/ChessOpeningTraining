import { Chess } from 'chess.ts';
import { castlingWithKingAndRookHome } from '../../../../shared/castlingWithKingAndRookHome/castlingWithKingAndRookHome';
import { readPlacement } from '../../../../../../../../../../../../shared/readPlacement/readPlacement';

// By side to move: where the other side's pawn lands after moving two squares,
// and the ranks it leaves empty.
const PAWN_JUMPS: Record<
  string,
  { pawn: string; landsOn: number; empty: number[] }
> = {
  w: { pawn: 'black pawn', landsOn: 5, empty: [6, 7] },
  b: { pawn: 'white pawn', landsOn: 4, empty: [2, 3] },
};

function couldHaveJumped(
  placement: ReturnType<typeof readPlacement>,
  turn: string,
  file: string,
): boolean {
  const { pawn, landsOn, empty } = PAWN_JUMPS[turn];
  return (
    placement.get(`${file}${landsOn}`)?.name === pawn &&
    empty.every((rank) => !placement.has(`${file}${rank}`))
  );
}

/** Drops castling and en passant that the pieces rule out. */
export function tidyStartFen(typed: string): string {
  // chess.ts writes it back with single spaces and plain numbers.
  const [board, turn, castling, enPassant, ...counters] = new Chess(
    typed.trim(),
  )
    .fen()
    .split(' ');
  const placement = readPlacement(board);
  const possible = castlingWithKingAndRookHome(board).filter((right) =>
    castling.includes(right),
  );
  return [
    board,
    turn,
    possible.join('') || '-',
    couldHaveJumped(placement, turn, enPassant[0]) ? enPassant : '-',
    ...counters,
  ].join(' ');
}
