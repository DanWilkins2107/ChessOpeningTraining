import { Side } from '../../../../../../../../../../shared/Side/Side';
import { moveSquares } from './elements/moveSquares/moveSquares';
import './MoveArrows.css';

// Best first, measured in squares. The engine shows up to five lines.
const STYLES = [
  { opacity: 0.95, shaft: 0.135, head: 0.67, wing: 0.35 },
  { opacity: 0.65, shaft: 0.09, head: 0.54, wing: 0.27 },
  { opacity: 0.45, shaft: 0.065, head: 0.46, wing: 0.22 },
  { opacity: 0.35, shaft: 0.05, head: 0.42, wing: 0.2 },
  { opacity: 0.3, shaft: 0.04, head: 0.39, wing: 0.18 },
];

type MoveArrowsProps = { fen: string; moves: string[]; orientation: Side };

function centreOf(square: string, orientation: Side) {
  // In squares from the top left of the board.
  const file = square.charCodeAt(0) - 'a'.charCodeAt(0) + 0.5;
  const rank = Number(square[1]) - 0.5;
  return orientation === Side.White
    ? { x: file, y: 8 - rank }
    : { x: 8 - file, y: rank };
}

export function MoveArrows({ fen, moves, orientation }: MoveArrowsProps) {
  const arrows = moves.flatMap((san, index) => {
    const squares = moveSquares(fen, san);
    if (!squares) return [];

    const start = centreOf(squares.from, orientation);
    const end = centreOf(squares.to, orientation);
    const [dx, dy] = [end.x - start.x, end.y - start.y];
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    const { opacity, shaft, head, wing } = STYLES[index];
    const tip = Math.hypot(dx, dy) - 0.03;
    const neck = tip - head;

    return (
      <path
        key={san}
        opacity={opacity}
        transform={`translate(${start.x} ${start.y}) rotate(${angle})`}
        d={`M0 ${shaft}A${shaft} ${shaft} 0 0 1 0 ${-shaft}H${neck}V${-wing}L${tip} 0L${neck} ${wing}V${shaft}Z`}
      />
    );
  });
  if (arrows.length === 0) return null;

  return (
    <svg className="move-arrows" viewBox="0 0 8 8" aria-hidden="true">
      {/* The best move goes last, to paint over the others. */}
      {arrows.reverse()}
    </svg>
  );
}
