import type { Piece } from '../../../../../../../../../../../../../../../../shared/pieces/pieces.constants';
import type { readPlacement } from '../../../../../../../../../../../../../../../../shared/readPlacement/readPlacement';

export function removeAll(
  placement: ReturnType<typeof readPlacement>,
  piece: Piece,
) {
  for (const [square, other] of placement) {
    if (other === piece) placement.delete(square);
  }
}
