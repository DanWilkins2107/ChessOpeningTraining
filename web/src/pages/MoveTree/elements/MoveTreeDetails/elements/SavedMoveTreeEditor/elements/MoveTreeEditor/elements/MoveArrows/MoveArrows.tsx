import { Side } from '../../../../../../../../../../shared/Side/Side';
import type { EngineLine } from '../../shared/EngineLine/EngineLine';
import { arrowStrength } from './elements/arrowStrength/arrowStrength';
import { moveSquares } from './elements/moveSquares/moveSquares';
import './MoveArrows.css';

// Measured in squares, from the faintest arrow to the strongest.
const styleOf = (strength: number) => ({
  opacity: 0.3 + 0.65 * strength,
  shaft: 0.04 + 0.095 * strength,
  head: 0.39 + 0.28 * strength,
  wing: 0.18 + 0.17 * strength,
});

type MoveArrowsProps = {
  fen: string;
  lines: EngineLine[];
  hoveredLine?: number;
  orientation: Side;
};

function centreOf(square: string, orientation: Side) {
  // In squares from the top left of the board.
  const file = square.charCodeAt(0) - 'a'.charCodeAt(0) + 0.5;
  const rank = Number(square[1]) - 0.5;
  return orientation === Side.White
    ? { x: file, y: 8 - rank }
    : { x: 8 - file, y: rank };
}

export function MoveArrows({
  fen,
  lines,
  hoveredLine,
  orientation,
}: MoveArrowsProps) {
  // Later arrows paint over earlier ones: the best goes last, or the hovered.
  const paintOrder = lines
    .map((line, index) => ({ ...line, hovered: index === hoveredLine }))
    .reverse()
    .sort((a, b) => Number(a.hovered) - Number(b.hovered));
  const arrows = paintOrder.flatMap(({ score, moves: [san], hovered }) => {
    const squares = moveSquares(fen, san);
    if (!squares) return [];

    const start = centreOf(squares.from, orientation);
    const end = centreOf(squares.to, orientation);
    const [dx, dy] = [end.x - start.x, end.y - start.y];
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    const { opacity, shaft, head, wing } = styleOf(
      arrowStrength(lines[0].score, score),
    );
    const tip = Math.hypot(dx, dy) - 0.03;
    const neck = tip - head;

    return (
      <path
        key={san}
        className={hovered ? 'move-arrows-hovered' : undefined}
        opacity={opacity}
        transform={`translate(${start.x} ${start.y}) rotate(${angle})`}
        d={`M0 ${shaft}A${shaft} ${shaft} 0 0 1 0 ${-shaft}H${neck}V${-wing}L${tip} 0L${neck} ${wing}V${shaft}Z`}
      />
    );
  });
  if (arrows.length === 0) return null;

  return (
    <svg className="move-arrows" viewBox="0 0 8 8" aria-hidden="true">
      {arrows}
    </svg>
  );
}
