import { CASTLING_PIECES } from './castlingWithKingAndRookHome.constants';
import { readPlacement } from '../../../../../../../../../../shared/readPlacement/readPlacement';

export function castlingWithKingAndRookHome(fen: string): string[] {
  const placement = readPlacement(fen);
  return CASTLING_PIECES.filter(([, pieces]) =>
    Object.entries(pieces).every(
      ([square, piece]) => placement.get(square)?.name === piece,
    ),
  ).map(([right]) => right);
}
