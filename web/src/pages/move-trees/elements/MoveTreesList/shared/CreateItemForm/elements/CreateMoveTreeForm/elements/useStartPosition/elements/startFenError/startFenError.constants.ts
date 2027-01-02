import { canTakeKing } from './elements/canTakeKing/canTakeKing';
import { countOf } from './elements/countOf/countOf';
import { pawnOnEndRow } from './elements/pawnOnEndRow/pawnOnEndRow';

// In order, as looking for check needs both kings on the board.
export const PROBLEMS: {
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
