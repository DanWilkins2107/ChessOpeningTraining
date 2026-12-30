import { Side } from '../../../../../../shared/Side/Side';
import { squareCentre } from '../../../../../../shared/squareCentre/squareCentre';
import './MoveMark.css';

const TICK = 'M4 8.5 7 11.5 12 5';
const CROSS = 'M5 5 11 11M11 5 5 11';

type MoveMarkProps = { square: string; correct: boolean };

// Sits on the top right corner of the square.
export function MoveMark({ square, correct }: MoveMarkProps) {
  const { x, y } = squareCentre(square, Side.White);

  return (
    <svg
      viewBox="0 0 16 16"
      className="move-mark"
      data-correct={correct}
      style={{ left: `${(x + 0.5) * 12.5}%`, top: `${(y - 0.5) * 12.5}%` }}
    >
      <path d={correct ? TICK : CROSS} />
    </svg>
  );
}
