import { Chess } from 'chess.ts';
import { readPlacement } from '../../../../../../../../../../../../shared/readPlacement/readPlacement';

const CASTLING_PIECES = Object.entries({
  K: { e1: 'white king', h1: 'white rook' },
  Q: { e1: 'white king', a1: 'white rook' },
  k: { e8: 'black king', h8: 'black rook' },
  q: { e8: 'black king', a8: 'black rook' },
});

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
  const possible = CASTLING_PIECES.filter(
    ([right, pieces]) =>
      castling.includes(right) &&
      Object.entries(pieces).every(
        ([square, piece]) => placement.get(square)?.name === piece,
      ),
  ).map(([right]) => right);
  return [
    board,
    turn,
    possible.join('') || '-',
    couldHaveJumped(placement, turn, enPassant[0]) ? enPassant : '-',
    ...counters,
  ].join(' ');
}
