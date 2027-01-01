import {
  DELAY_BETWEEN_MOVES_MS,
  FIRST_MOVE_DELAY_MS,
  MOVES,
} from './TreeSketch.constants';
import './TreeSketch.css';

export function TreeSketch() {
  return (
    <svg className="tree-sketch" viewBox="0 0 410 140" aria-hidden="true">
      {MOVES.map(({ x, y, previousMoveIndex }, index) => {
        if (previousMoveIndex === undefined) return null;
        const previousMove = MOVES[previousMoveIndex];
        const middleX = (previousMove.x + x) / 2;
        return (
          <path
            key={index}
            className="tree-sketch-line"
            pathLength={1}
            d={`M${previousMove.x} ${previousMove.y}C${middleX} ${previousMove.y} ${middleX} ${y} ${x} ${y}`}
            style={{ animationDelay: `${index * DELAY_BETWEEN_MOVES_MS}ms` }}
          />
        );
      })}
      {MOVES.map(({ san, x, y, mine }, index) => (
        <g
          key={index}
          className="tree-sketch-move"
          data-mine={mine}
          style={{
            animationDelay: `${FIRST_MOVE_DELAY_MS + index * DELAY_BETWEEN_MOVES_MS}ms`,
          }}
        >
          <rect x={x - 27} y={y - 15} width={54} height={30} rx={15} />
          <text x={x} y={y + 5}>
            {san}
          </text>
        </g>
      ))}
    </svg>
  );
}
