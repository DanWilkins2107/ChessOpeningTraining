import { moveSquares } from './elements/moveSquares/moveSquares';
import type { Side } from '../Side/Side';
import { squareCentre } from './elements/squareCentre/squareCentre';

/**
 * Where to draw a move's arrow, measured in squares. Draw it pointing right
 * from the origin: the transform puts it on the board.
 */
export function arrowPlacement(fen: string, san: string, orientation: Side) {
  const squares = moveSquares(fen, san);
  if (!squares) return null;

  const start = squareCentre(squares.from, orientation);
  const end = squareCentre(squares.to, orientation);
  const [dx, dy] = [end.x - start.x, end.y - start.y];
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return {
    length: Math.hypot(dx, dy),
    transform: `translate(${start.x} ${start.y}) rotate(${angle})`,
  };
}
