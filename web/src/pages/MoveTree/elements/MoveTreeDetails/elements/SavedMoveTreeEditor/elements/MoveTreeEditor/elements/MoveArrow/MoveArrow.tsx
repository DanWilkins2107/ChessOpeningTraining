import { Side } from '../../../../../../../../../../shared/Side/Side';
import { moveSquares } from './elements/moveSquares/moveSquares';
import './MoveArrow.css';

type MoveArrowProps = { fen: string; san?: string; orientation: Side };

// Square centres, in squares from the top left of the board.
function centreOf(square: string, orientation: Side) {
  const file = square.charCodeAt(0) - 'a'.charCodeAt(0) + 0.5;
  const rank = Number(square[1]) - 0.5;
  return orientation === Side.White
    ? { x: file, y: 8 - rank }
    : { x: 8 - file, y: rank };
}

// Laid over a board, in a wrapper the size of the board.
export function MoveArrow({ fen, san, orientation }: MoveArrowProps) {
  const squares = san && moveSquares(fen, san);
  if (!squares) return null;

  const start = centreOf(squares.from, orientation);
  const end = centreOf(squares.to, orientation);
  const [dx, dy] = [end.x - start.x, end.y - start.y];
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const tip = Math.hypot(dx, dy) - 0.03;
  const neck = tip - 0.54;

  return (
    <svg className="move-arrow" viewBox="0 0 8 8" aria-hidden="true">
      <path
        transform={`translate(${start.x} ${start.y}) rotate(${angle})`}
        d={`M0 .09A.09 .09 0 0 1 0 -.09H${neck}V-.27L${tip} 0L${neck} .27V.09Z`}
      />
    </svg>
  );
}
