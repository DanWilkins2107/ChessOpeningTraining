import { castlingAfter } from './elements/castlingAfter/castlingAfter';
import { PIECES } from '../../../../../../../../../../../../../../shared/pieces/pieces.constants';
import type { Piece } from '../../../../../../../../../../../../../../shared/pieces/pieces.constants';
import { readPlacement } from '../../../../../../../../../../../../../../shared/readPlacement/readPlacement';
import { removeAll } from './elements/removeAll/removeAll';
import { writeBoard } from './elements/writeBoard/writeBoard';

export function placeMoveOrRemovePiece(
  fen: string,
  piece: Piece,
  { from, to }: { from?: string; to?: string },
): string {
  const placement = readPlacement(fen);
  if (from) placement.delete(from);
  if (to) {
    if (piece === PIECES.K || piece === PIECES.k) removeAll(placement, piece);
    placement.set(to, piece);
  }
  const board = writeBoard(placement);
  const turn = fen.split(' ')[1];
  return `${board} ${turn} ${castlingAfter(fen, board)} - 0 1`;
}
