import { moveSquares } from '../../../../../../shared/moveSquares/moveSquares';
import type { Side } from '../../../../../../shared/Side/Side';
import { squareCentre } from '../../../../../../shared/squareCentre/squareCentre';
import './HintArrow.css';

type HintArrowProps = { fen: string; san: string; orientation: Side };

export function HintArrow({ fen, san, orientation }: HintArrowProps) {
  const squares = moveSquares(fen, san);
  if (!squares) return null;

  const start = squareCentre(squares.from, orientation);
  const end = squareCentre(squares.to, orientation);
  const [dx, dy] = [end.x - start.x, end.y - start.y];
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const tip = Math.hypot(dx, dy);

  return (
    <svg className="hint-arrow" viewBox="0 0 8 8" aria-hidden="true">
      <path
        transform={`translate(${start.x} ${start.y}) rotate(${angle})`}
        d={`M0 0H${tip}m-0.25 -0.22L${tip} 0l-0.25 0.22`}
      />
    </svg>
  );
}
