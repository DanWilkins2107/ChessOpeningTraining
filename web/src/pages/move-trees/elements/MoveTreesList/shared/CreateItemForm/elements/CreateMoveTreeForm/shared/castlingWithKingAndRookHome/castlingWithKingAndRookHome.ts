import { readPlacement } from '../../../../../../../../../../shared/readPlacement/readPlacement';

const CASTLING_PIECES = Object.entries({
  K: { e1: 'white king', h1: 'white rook' },
  Q: { e1: 'white king', a1: 'white rook' },
  k: { e8: 'black king', h8: 'black rook' },
  q: { e8: 'black king', a8: 'black rook' },
});

export function castlingWithKingAndRookHome(fen: string): string[] {
  const placement = readPlacement(fen);
  return CASTLING_PIECES.filter(([, pieces]) =>
    Object.entries(pieces).every(
      ([square, piece]) => placement.get(square)?.name === piece,
    ),
  ).map(([right]) => right);
}
