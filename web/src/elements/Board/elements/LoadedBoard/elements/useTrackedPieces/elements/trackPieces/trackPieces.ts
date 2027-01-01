import type { PlacedPiece } from '../../../../../../../../shared/placedPiece/placedPiece';
import type { Piece } from '../../../../../../../../shared/pieces/pieces.constants';
import { readPlacement } from '../../../../../../../../shared/readPlacement/readPlacement';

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

function reuseOrCreateId(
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

function unusedId(usedIds: Set<number>): number {
  let id = 0;
  while (usedIds.has(id)) id += 1;
  return id;
}
