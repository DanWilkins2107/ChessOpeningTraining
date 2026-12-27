import { useInView } from './useInView';

type Move = { san: string; col: number; y: number; from?: number };

// Even columns are your moves, odd columns are theirs.
const MOVES: Move[] = [
  { san: 'e4', col: 0, y: 160 },
  { san: 'e5', col: 1, y: 85, from: 0 },
  { san: 'c5', col: 1, y: 215, from: 0 },
  { san: 'e6', col: 1, y: 290, from: 0 },
  { san: 'Nf3', col: 2, y: 85, from: 1 },
  { san: 'Nf3', col: 2, y: 215, from: 2 },
  { san: 'd4', col: 2, y: 290, from: 3 },
  { san: 'Nc6', col: 3, y: 35, from: 4 },
  { san: 'Nf6', col: 3, y: 135, from: 4 },
  { san: 'd6', col: 3, y: 215, from: 5 },
  { san: 'd5', col: 3, y: 290, from: 6 },
  { san: 'Bc4', col: 4, y: 35, from: 7 },
  { san: 'Nxe5', col: 4, y: 135, from: 8 },
  { san: 'd4', col: 4, y: 215, from: 9 },
  { san: 'Nc3', col: 4, y: 290, from: 10 },
];
const x = (col: number) => 34 + col * 103;

export function GrowingTree() {
  const { ref, seen } = useInView<SVGSVGElement>();
  return (
    <svg
      ref={ref}
      className="growing-tree"
      data-seen={seen}
      viewBox="0 0 480 325"
      role="img"
      aria-label="A move tree: your 1.e4, their replies, and your answer to each"
    >
      {MOVES.map(({ col, y, from }, i) => {
        if (from === undefined) return null;
        const start = MOVES[from];
        const [x1, x2] = [x(start.col), x(col)];
        const mid = (x1 + x2) / 2;
        return (
          <path
            key={i}
            pathLength={1}
            data-col={col}
            d={`M${x1} ${start.y} C${mid} ${start.y} ${mid} ${y} ${x2} ${y}`}
          />
        );
      })}
      {MOVES.map(({ san, col, y }, i) => (
        <g key={i} data-col={col} data-yours={col % 2 === 0}>
          <rect x={x(col) - 30} y={y - 17} width={60} height={34} rx={17} />
          <text x={x(col)} y={y + 6}>
            {san}
          </text>
        </g>
      ))}
    </svg>
  );
}
