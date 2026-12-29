import { Chess } from 'chess.ts';
import { readPlacement } from '../../../../../../../../../../../../shared/readPlacement/readPlacement';

const CASTLING_PIECES = new Map([
  ['K', { e1: 'white king', h1: 'white rook' }],
  ['Q', { e1: 'white king', a1: 'white rook' }],
  ['k', { e8: 'black king', h8: 'black rook' }],
  ['q', { e8: 'black king', a8: 'black rook' }],
]);

/** Drops castling that the pieces rule out, which many FENs still allow. */
export function tidyStartFen(typed: string): string {
  // chess.ts writes it back with single spaces and plain numbers.
  const [board, turn, castling, ...rest] = new Chess(typed.trim())
    .fen()
    .split(' ');
  const placement = readPlacement(board);
  const canCastle = (right: string) =>
    Object.entries(CASTLING_PIECES.get(right) ?? {}).every(
      ([square, piece]) => placement.get(square)?.name === piece,
    );
  // A lone dash, for no castling, is kept as it is.
  const possible = [...castling].filter(canCastle).join('') || '-';
  return [board, turn, possible, ...rest].join(' ');
}
