import type { PlacedPiece } from '../../../../../../../../shared/placedPiece/placedPiece';
import { readPlacement } from '../../../../../../../../shared/readPlacement/readPlacement';
import { reuseOrCreateId } from './elements/reuseOrCreateId/reuseOrCreateId';

export function trackPieces(
  previous: PlacedPiece[],
  position: string,
): PlacedPiece[] {
  const arriving = readPlacement(position);

  const stayed = previous.filter(
    (placed) => arriving.get(placed.square)?.name === placed.piece.name,
  );
  const unchangedSquares = new Set(stayed.map((placed) => placed.square));
  const piecesOffTheirSquare = previous.filter(
    (placed) => !unchangedSquares.has(placed.square),
  );
  const usedIds = new Set(previous.map((placed) => placed.id));

  const arrived = [...arriving]
    .filter(([square]) => !unchangedSquares.has(square))
    .map(([square, piece]) => ({
      id: reuseOrCreateId(piecesOffTheirSquare, usedIds, piece),
      square,
      piece,
    }));

  // Ascending id keeps the render order fixed, so a slide in flight is never
  // interrupted by React moving the image to a new place in the DOM.
  return [...stayed, ...arrived].sort((left, right) => left.id - right.id);
}
