import type { PlacedPiece } from '../../../../../../../../../../shared/placedPiece/placedPiece';
import type { Piece } from '../../../../../../../../../../shared/pieces/pieces.constants';
import { unusedId } from './elements/unusedId/unusedId';

export function reuseOrCreateId(
  piecesOffTheirSquare: PlacedPiece[],
  usedIds: Set<number>,
  piece: Piece,
): number {
  const index = piecesOffTheirSquare.findIndex(
    (placed) => placed.piece.name === piece.name,
  );
  const id =
    index === -1
      ? unusedId(usedIds)
      : piecesOffTheirSquare.splice(index, 1)[0].id;
  usedIds.add(id);
  return id;
}
