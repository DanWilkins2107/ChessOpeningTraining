import { Chess } from 'chess.ts';
import { castlingWithKingAndRookHome } from '../../../../shared/castlingWithKingAndRookHome/castlingWithKingAndRookHome';
import { couldHaveJumped } from './elements/couldHaveJumped/couldHaveJumped';
import { readPlacement } from '../../../../../../../../../../../../shared/readPlacement/readPlacement';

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
