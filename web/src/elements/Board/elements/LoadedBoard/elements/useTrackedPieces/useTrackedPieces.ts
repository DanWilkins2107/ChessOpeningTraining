import { useState } from 'react';
import { trackPieces } from './elements/trackPieces/trackPieces';
import type { PlacedPiece } from '../../../../../../shared/placedPiece/placedPiece';

export function useTrackedPieces(position: string): PlacedPiece[] {
  const [shown, setShown] = useState(() => ({
    position,
    pieces: trackPieces([], position),
  }));
  const current =
    shown.position === position
      ? shown
      : { position, pieces: trackPieces(shown.pieces, position) };
  if (current !== shown) setShown(current);

  return current.pieces;
}
