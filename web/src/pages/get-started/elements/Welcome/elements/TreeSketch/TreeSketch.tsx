import './TreeSketch.css';

const MOVES = [
  { san: 'e4', x: 40, y: 80, mine: true },
  { san: 'e5', x: 150, y: 40, from: 0 },
  { san: 'c5', x: 150, y: 120, from: 0 },
  { san: 'Nf3', x: 260, y: 40, from: 1, mine: true },
  { san: 'Nf3', x: 260, y: 120, from: 2, mine: true },
  { san: 'Nc6', x: 370, y: 18, from: 3 },
  { san: 'Nf6', x: 370, y: 62, from: 3 },
  { san: 'd6', x: 370, y: 120, from: 4 },
];

/** Decorative: a small move tree that grows move by move. */
export function TreeSketch() {
  return (
    <svg className="tree-sketch" viewBox="0 0 410 140" aria-hidden="true">
      {MOVES.map(({ x, y, from }, index) => {
        if (from === undefined) return null;
        const start = MOVES[from];
        const middle = (start.x + x) / 2;
        return (
          <path
            key={index}
            className="tree-sketch-line"
            pathLength={1}
            d={`M${start.x} ${start.y}C${middle} ${start.y} ${middle} ${y} ${x} ${y}`}
            style={{ animationDelay: `${index * 180}ms` }}
          />
        );
      })}
      {MOVES.map(({ san, x, y, mine }, index) => (
        <g
          key={index}
          className="tree-sketch-move"
          data-mine={mine}
          style={{ animationDelay: `${index * 180 + 120}ms` }}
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
