import { Chess } from 'chess.ts';
import { isSaveableFen } from '../../shared/isSaveableFen/isSaveableFen';

const countOf = (board: string, piece: string) => board.split(piece).length - 1;

const pawnOnEndRow = (board: string) => /^[^/]*p|p[^/]*$/i.test(board);

// Whether the side that has just moved left its own king in check.
const canTakeKing = (board: string, turn: string) =>
  new Chess(`${board} ${turn === 'w' ? 'b' : 'w'} - - 0 1`).inCheck();

// In order, as looking for check needs both kings on the board.
const PROBLEMS: {
  found: (board: string, turn: string) => boolean;
  message: string;
}[] = [
  {
    found: (board) => countOf(board, 'K') !== 1,
    message: 'White needs one king.',
  },
  {
    found: (board) => countOf(board, 'k') !== 1,
    message: 'Black needs one king.',
  },
  { found: pawnOnEndRow, message: "Pawns can't be on the first or last row." },
  {
    found: (board, turn) => turn === 'w' && canTakeKing(board, turn),
    message: "Black is in check, so it can't be White's move.",
  },
  {
    found: (board, turn) => turn === 'b' && canTakeKing(board, turn),
    message: "White is in check, so it can't be Black's move.",
  },
];

export function startFenError(typed: string): string | undefined {
  if (!isSaveableFen(typed)) return 'Please enter a valid FEN.';

  const [board, turn] = typed.trim().split(/\s+/);
  return PROBLEMS.find(({ found }) => found(board, turn))?.message;
}
