import { boardAxes } from '../../../../../../../../../../../../../../shared/boardAxes/boardAxes';
import { PIECES } from '../../../../../../../../../../../../../../shared/pieces/pieces.constants';
import type { Piece } from '../../../../../../../../../../../../../../shared/pieces/pieces.constants';
import { castlingWithKingAndRookHome } from '../../../../../../shared/castlingWithKingAndRookHome/castlingWithKingAndRookHome';
import { readPlacement } from '../../../../../../../../../../../../../../shared/readPlacement/readPlacement';
import { Side } from '../../../../../../../../../../../../../../shared/Side/Side';

const { files, ranks } = boardAxes(Side.White);
const letters = new Map(
  Object.entries(PIECES).map(([letter, piece]) => [piece, letter]),
);

type Placement = ReturnType<typeof readPlacement>;

function writeBoard(placement: Placement): string {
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

function castlingAfter(fen: string, board: string): string {
  const allowed = fen.split(' ')[2];
  const possibleBefore = castlingWithKingAndRookHome(fen);
  const rights = castlingWithKingAndRookHome(board).filter(
    (right) => allowed.includes(right) || !possibleBefore.includes(right),
  );
  return rights.join('') || '-';
}

function removeAll(placement: Placement, piece: Piece) {
  for (const [square, other] of placement) {
    if (other === piece) placement.delete(square);
  }
}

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
