import { Side } from '../../../../../../shared/Side/Side';
import { squareCentre } from '../../../../../../shared/squareCentre/squareCentre';
import { CROSS, TICK } from './MoveMark.constants';
import './MoveMark.css';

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
