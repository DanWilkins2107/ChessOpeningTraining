import { Chess } from 'chess.ts';
import type { PieceSymbol } from 'chess.ts';
import { editFen } from '../../../../shared/editFen/editFen';
import { PIECES } from '../../../../../../../../../../../../../../shared/pieces/pieces.constants';
import { possibleCastling } from '../../../../../../shared/possibleCastling/possibleCastling';
import { readPlacement } from '../../../../../../../../../../../../../../shared/readPlacement/readPlacement';

// Castling that the pieces have just made possible is allowed. The rest stays
// as it was, less any they now rule out.
function castlingAfter(fen: string, board: string): string[] {
  const before = possibleCastling(fen);
  const castling = fen.split(' ')[2];
  return possibleCastling(board).filter(
    (right) => castling.includes(right) || !before.includes(right),
  );
}

// Only one king each, so placing another moves it.
function removeKing(chess: Chess, king: string) {
  for (const [square, piece] of readPlacement(chess.fen())) {
    if (piece === PIECES[king]) chess.remove(square);
  }
}

/** Moves a piece. Without a from it's new, and without a to it's removed. */
export function placeMoveOrRemovePiece(
  fen: string,
  symbol: string,
  { from, to }: { from?: string; to?: string },
): string {
  const chess = new Chess(fen);
  // as-reason: every FEN letter in lower case is a PieceSymbol.
  const type = symbol.toLowerCase() as PieceSymbol;
  if (from) chess.remove(from);
  if (to) {
    if (type === 'k') removeKing(chess, symbol);
    chess.put({ type, color: symbol === type ? 'b' : 'w' }, to);
  }
  const [board] = chess.fen().split(' ');
  return editFen(fen, { board, castling: castlingAfter(fen, board) });
}
