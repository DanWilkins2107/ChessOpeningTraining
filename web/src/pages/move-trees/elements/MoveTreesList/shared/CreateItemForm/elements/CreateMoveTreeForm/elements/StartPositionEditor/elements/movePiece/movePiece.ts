import { boardAxes } from '../../../../../../../../../../../../shared/boardAxes/boardAxes';
import { PIECES } from '../../../../../../../../../../../../shared/pieces/pieces.constants';
import { possibleCastling } from '../../../../shared/possibleCastling/possibleCastling';
import { readPlacement } from '../../../../../../../../../../../../shared/readPlacement/readPlacement';
import { Side } from '../../../../../../../../../../../../shared/Side/Side';

const { files, ranks } = boardAxes(Side.White);
const letters = new Map(
  Object.entries(PIECES).map(([letter, piece]) => [piece, letter]),
);

// A setup can contain two kings of one colour, which chess.ts cannot load.
function writeBoard(placement: ReturnType<typeof readPlacement>): string {
  return ranks
    .map((rank) =>
      files
        .map((file) => {
          const piece = placement.get(file + rank);
          return piece ? letters.get(piece) : '1';
        })
        .join('')
        .replace(/1+/g, (empty) => String(empty.length)),
    )
    .join('/');
}

export function movePiece(fen: string, from: string, to: string): string {
  const placement = readPlacement(fen);
  const piece = placement.get(from)!;
  placement.delete(from);
  if (piece === PIECES.K || piece === PIECES.k) {
    for (const [square, other] of placement) {
      if (other === piece) placement.delete(square);
    }
  }
  placement.set(to, piece);
  const board = writeBoard(placement);
  const [, turn, castling] = fen.split(' ');
  // Keep existing rights and allow castling newly enabled by this edit.
  const before = possibleCastling(fen);
  const rights = possibleCastling(board).filter(
    (right) => castling.includes(right) || !before.includes(right),
  );
  return [board, turn, rights.join('') || '-', '-', '0', '1'].join(' ');
}
