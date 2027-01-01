import { Chess } from 'chess.ts';

// Whether the side that has just moved left its own king in check.
export const canTakeKing = (board: string, turn: string) =>
  new Chess(`${board} ${turn === 'w' ? 'b' : 'w'} - - 0 1`).inCheck();
