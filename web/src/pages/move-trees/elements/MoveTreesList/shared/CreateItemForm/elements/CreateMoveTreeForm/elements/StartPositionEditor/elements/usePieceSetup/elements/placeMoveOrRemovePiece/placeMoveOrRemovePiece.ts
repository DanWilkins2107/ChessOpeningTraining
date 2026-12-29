import { boardAxes } from '../../../../../../../../../../../../../../shared/boardAxes/boardAxes';
import { editFen } from '../../../../shared/editFen/editFen';
import { pieceLetter } from '../../shared/pieceLetter/pieceLetter';
import { PIECES } from '../../../../../../../../../../../../../../shared/pieces/pieces.constants';
import { possibleCastling } from '../../../../../../shared/possibleCastling/possibleCastling';
import { readPlacement } from '../../../../../../../../../../../../../../shared/readPlacement/readPlacement';
import { Side } from '../../../../../../../../../../../../../../shared/Side/Side';

const { files, ranks } = boardAxes(Side.White);

// Not through chess.ts, which can't load two kings of one colour.
function writeBoard(placement: ReturnType<typeof readPlacement>): string {
  return ranks
    .map((rank) =>
      files
        .map((file) => pieceLetter(placement.get(`${file}${rank}`)) ?? '1')
        .join('')
        .replace(/1+/g, (empty) => String(empty.length)),
    )
    .join('/');
}

// Castling that the pieces have just made possible is allowed. The rest stays
// as it was, less any they now rule out.
function castlingAfter(fen: string, board: string): string[] {
  const before = possibleCastling(fen);
  const castling = fen.split(' ')[2];
  return possibleCastling(board).filter(
    (right) => castling.includes(right) || !before.includes(right),
  );
}

/** Moves a piece. Without a from it's new, and without a to it's removed. */
export function placeMoveOrRemovePiece(
  fen: string,
  symbol: string,
  { from, to }: { from?: string; to?: string },
): string {
  const placement = readPlacement(fen);
  const piece = PIECES[symbol];
  if (from) placement.delete(from);
  else if (symbol.toLowerCase() === 'k') {
    // Only one king each, so placing another moves it.
    for (const [square, other] of placement) {
      if (other === piece) placement.delete(square);
    }
  }
  if (to) placement.set(to, piece);
  const board = writeBoard(placement);
  return editFen(fen, { board, castling: castlingAfter(fen, board) });
}
