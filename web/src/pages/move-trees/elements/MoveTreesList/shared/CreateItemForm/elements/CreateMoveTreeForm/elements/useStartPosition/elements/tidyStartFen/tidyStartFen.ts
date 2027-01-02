import { Chess } from 'chess.ts';
import { castlingWithKingAndRookHome } from '../../../../shared/castlingWithKingAndRookHome/castlingWithKingAndRookHome';
import { readPlacement } from '../../../../../../../../../../../../shared/readPlacement/readPlacement';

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

export function tidyStartFen(typed: string): string {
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
