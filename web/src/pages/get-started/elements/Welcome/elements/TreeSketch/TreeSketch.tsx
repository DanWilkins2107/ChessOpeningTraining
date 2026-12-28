import './TreeSketch.css';

const FIRST_MOVE_DELAY_MS = 120;
const DELAY_BETWEEN_MOVES_MS = 180;

const MOVES = [
  { san: 'e4', x: 40, y: 80, mine: true },
  { san: 'e5', x: 150, y: 40, previousMoveIndex: 0 },
  { san: 'c5', x: 150, y: 120, previousMoveIndex: 0 },
  { san: 'Nf3', x: 260, y: 40, previousMoveIndex: 1, mine: true },
  { san: 'Nf3', x: 260, y: 120, previousMoveIndex: 2, mine: true },
  { san: 'Nc6', x: 370, y: 18, previousMoveIndex: 3 },
  { san: 'Nf6', x: 370, y: 62, previousMoveIndex: 3 },
  { san: 'd6', x: 370, y: 120, previousMoveIndex: 4 },
];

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
