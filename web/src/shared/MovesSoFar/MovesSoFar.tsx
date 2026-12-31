import { useScrollToLatest } from './elements/useScrollToLatest/useScrollToLatest';
import './MovesSoFar.css';

type MovesSoFarProps = { moves: string[]; asking: boolean };

export function MovesSoFar({ moves, asking }: MovesSoFarProps) {
  const scroller = useScrollToLatest(moves, asking);
  const cells = asking ? [...moves, '?'] : moves;
  const rows = Array.from({ length: Math.ceil(cells.length / 2) }, (_, i) =>
    cells.slice(i * 2, i * 2 + 2),
  );

  return (
    <div
      ref={scroller}
      role="region"
      aria-label="Moves so far"
      tabIndex={0}
      className="moves-so-far"
    >
      <ol className="moves-so-far-list">
        {rows.map((row, i) => (
          <li key={i} className="moves-so-far-row">
            <span className="moves-so-far-number">{i + 1}.</span>
            {row.map((cell, j) => (
              <span
                key={j}
                className="moves-so-far-move"
                data-asked={i * 2 + j === moves.length}
              >
                {cell}
              </span>
            ))}
          </li>
        ))}
      </ol>
    </div>
  );
}
