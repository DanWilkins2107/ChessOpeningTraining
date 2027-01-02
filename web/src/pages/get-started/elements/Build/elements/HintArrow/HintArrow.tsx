import { arrowPlacement } from '../../../../../../shared/arrowPlacement/arrowPlacement';
import type { Side } from '../../../../../../shared/Side/Side';
import './HintArrow.css';

type HintArrowProps = { fen: string; san: string; orientation: Side };

export function HintArrow({ fen, san, orientation }: HintArrowProps) {
  const placement = arrowPlacement(fen, san, orientation);
  if (!placement) return null;

  const { length, transform } = placement;
  return (
    <svg className="hint-arrow" viewBox="0 0 8 8" aria-hidden="true">
      <path
        transform={transform}
        d={`M0 0H${length}m-0.25 -0.22L${length} 0l-0.25 0.22`}
      />
    </svg>
  );
}
