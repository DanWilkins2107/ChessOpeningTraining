import { useEffect, useRef } from 'react';
import './MovesSoFar.css';

type MovesSoFarProps = { moves: string[]; asking: boolean };

export function MovesSoFar({ moves, asking }: MovesSoFarProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const cells = asking ? [...moves, '?'] : moves;
  const rows = Array.from({ length: Math.ceil(cells.length / 2) }, (_, i) =>
    cells.slice(i * 2, i * 2 + 2),
  );

  // A long line scrolls, so keep its latest move in view.
  useEffect(() => {
    // Effects run after mount, so the ref is always set.
    const element = scroller.current!;
    element.scrollTop = element.scrollHeight;
  }, [moves, asking]);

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
