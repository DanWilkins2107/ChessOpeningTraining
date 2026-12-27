import { EXAMPLE_MOVES } from '../../shared/exampleMoves/exampleMoves.constants';
import { isYours } from '../../shared/isYours/isYours';
import './GrowingTree.css';

const MOVE_WIDTH = 66;
const MOVE_HEIGHT = 38;
const FONT_SIZE = 19;
// Drops the text's baseline so it sits in the middle of its move.
const BASELINE = 6.5;

const xOf = (col: number) => 36 + col * 102;

type GrowingTreeProps = {
  /** How many of the example's moves are in the tree. */
  count: number;
  /** The indexes of the moves on the board, which stand out. */
  line: number[];
  /** Once finished, every line stands out. */
  finished: boolean;
};

export function GrowingTree({ count, line, finished }: GrowingTreeProps) {
  const moves = EXAMPLE_MOVES.slice(0, count);
  const isLit = (index: number) => finished || line.includes(index);

  return (
    <svg
      className="growing-tree"
      viewBox="0 0 480 325"
      role="img"
      aria-label="A move tree: your 1.e4, their replies, and your answer to each"
    >
      {moves.map(({ col, y, from }, i) => {
        if (from === undefined) return null;
        const start = EXAMPLE_MOVES[from];
        const startX = xOf(start.col);
        const endX = xOf(col);
        const midX = (startX + endX) / 2;
        return (
          <path
            key={i}
            // Lets the CSS draw every branch as if it were 1 long.
            pathLength={1}
            data-lit={isLit(i)}
            d={`M${startX} ${start.y} C${midX} ${start.y} ${midX} ${y} ${endX} ${y}`}
          />
        );
      })}
      {moves.map((move, i) => (
        <g
          key={i}
          data-lit={isLit(i)}
          data-yours={isYours(move)}
          data-current={!finished && i === line.at(-1)}
        >
          <rect
            x={xOf(move.col) - MOVE_WIDTH / 2}
            y={move.y - MOVE_HEIGHT / 2}
            width={MOVE_WIDTH}
            height={MOVE_HEIGHT}
            rx={MOVE_HEIGHT / 2}
          />
          <text x={xOf(move.col)} y={move.y + BASELINE} fontSize={FONT_SIZE}>
            {move.san}
          </text>
        </g>
      ))}
    </svg>
  );
}
