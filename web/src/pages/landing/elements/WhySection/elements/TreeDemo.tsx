// Each move grows from its parent, bottom to top.
const MOVES = [
  { id: 'e4', x: 220, y: 380 },
  { id: 'e5', x: 125, y: 295, from: 'e4' },
  { id: 'c5', x: 315, y: 295, from: 'e4' },
  { id: 'Nf3', x: 125, y: 210, from: 'e5' },
  { id: 'd4', x: 265, y: 210, from: 'c5' },
  { id: 'Nc3', x: 370, y: 210, from: 'c5' },
  { id: 'Nc6', x: 75, y: 125, from: 'Nf3' },
  { id: 'Nf6', x: 175, y: 125, from: 'Nf3' },
  { id: 'cxd4', x: 265, y: 125, from: 'd4' },
  { id: 'g6', x: 370, y: 125, from: 'Nc3' },
  { id: 'Bb5', x: 35, y: 40, from: 'Nc6' },
  { id: 'Bc4', x: 115, y: 40, from: 'Nc6' },
  { id: 'Nxe5', x: 195, y: 40, from: 'Nf6' },
  { id: 'c3', x: 275, y: 40, from: 'cxd4' },
  { id: 'g3', x: 370, y: 40, from: 'g6' },
];

const delay = (x: number, y: number) => ({
  animationDelay: `${(380 - y) * 7 + x}ms`,
});

export function TreeDemo() {
  return (
    <figure className="why-demo">
      <svg
        className="why-tree"
        viewBox="0 0 410 410"
        role="img"
        aria-label="A tree of chess moves, growing from one first move"
      >
        {MOVES.map(({ id, x, y, from }) => {
          const parent = MOVES.find((move) => move.id === from);
          return (
            parent && (
              <path
                key={id}
                pathLength="1"
                style={delay(x, y + 40)}
                d={`M${parent.x} ${parent.y} C${parent.x} ${parent.y - 45} ${x} ${y + 45} ${x} ${y}`}
              />
            )
          );
        })}
        {MOVES.map(({ id, x, y, from }) => (
          <g key={id} style={delay(x, y)} data-root={!from}>
            <rect x={x - 30} y={y - 17} width="60" height="34" rx="17" />
            <text x={x} y={y + 5}>
              {id}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
