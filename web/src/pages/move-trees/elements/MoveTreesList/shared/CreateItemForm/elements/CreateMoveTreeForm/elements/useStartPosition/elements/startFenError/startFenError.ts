import { Chess } from 'chess.ts';
import { isFen } from '../../shared/isFen/isFen';

const countOf = (board: string, piece: string) => board.split(piece).length - 1;

const pawnOnEndRow = (board: string) => /^[^/]*p|p[^/]*$/i.test(board);

// Whether the side that has just moved left its own king in check.
const canTakeKing = (board: string, turn: string) =>
  new Chess(`${board} ${turn === 'w' ? 'b' : 'w'} - - 0 1`).inCheck();

export function startFenError(typed: string): string | undefined {
  if (!isFen(typed)) return 'Please enter a valid FEN.';

  const [board, turn] = typed.trim().split(/\s+/);
  if (countOf(board, 'K') !== 1) return 'White needs one king.';
  if (countOf(board, 'k') !== 1) return 'Black needs one king.';
  if (pawnOnEndRow(board)) return "Pawns can't be on the first or last row.";
  if (!canTakeKing(board, turn)) return undefined;
  return turn === 'w'
    ? "Black is in check, so it can't be White's move."
    : "White is in check, so it can't be Black's move.";
}
