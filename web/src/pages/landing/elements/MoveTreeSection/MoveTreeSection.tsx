import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Board } from '../../../../elements/Board/Board';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { prefersReducedMotion } from '../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { Side } from '../../../../shared/Side/Side';
import { useInView } from '../HowItWorks/useInView';
import { isYours, MOVES, pathTo, STEPS } from './buildSteps';
import type { Step } from './buildSteps';
import './MoveTreeSection.css';

const x = (col: number) => 36 + col * 102;

function Tree({ step, done }: { step: Step; done: boolean }) {
  const path = pathTo(step.at);
  // Once it's built, no line stands out.
  const lit = (i: number) => done || path.includes(i);
  const shown = MOVES.slice(0, step.count);
  return (
    <svg
      className="move-tree"
      viewBox="0 0 480 325"
      role="img"
      aria-label="A move tree: your 1.e4, their replies, and your answer to each"
    >
      {shown.map(({ col, y, from }, i) => {
        if (from === undefined) return null;
        const start = MOVES[from];
        const [x1, x2] = [x(start.col), x(col)];
        const mid = (x1 + x2) / 2;
        return (
          <path
            key={i}
            pathLength={1}
            data-lit={lit(i)}
            d={`M${x1} ${start.y} C${mid} ${start.y} ${mid} ${y} ${x2} ${y}`}
          />
        );
      })}
      {shown.map((move, i) => (
        <g
          key={i}
          data-lit={lit(i)}
          data-yours={isYours(move)}
          data-current={!done && i === step.at}
        >
          <rect
            x={x(move.col) - 33}
            y={move.y - 19}
            width={66}
            height={38}
            rx={19}
          />
          <text x={x(move.col)} y={move.y + 6.5}>
            {move.san}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function MoveTreeSection() {
  // Prototype only: `/?tree=alone` shows the version without a board.
  const alone = useSearchParams()[0].get('tree') === 'alone';
  const { ref, seen } = useInView<HTMLDivElement>();
  const [still] = useState(prefersReducedMotion);
  const last = STEPS.length - 1;
  const [at, setAt] = useState(still ? last : 0);
  const step = STEPS[at];

  useEffect(() => {
    if (!seen || at === last) return;
    const timer = setTimeout(() => setAt(at + 1), STEPS[at].ms);
    return () => clearTimeout(timer);
  }, [at, seen, last]);

  const position = useMemo(
    () => linePosition(pathTo(step.at).map((i) => MOVES[i].san)),
    [step.at],
  );

  return (
    <section className="tree-section" data-alone={alone}>
      <div className="tree-section-text">
        <h2>Build your move tree</h2>
        <p>
          Add the moves you want to play, and your answer to each reply. It
          branches as you go.
        </p>
      </div>
      <div ref={ref} className="tree-section-play">
        {!alone && (
          // Only a picture of the board, so nothing in it takes focus.
          <div inert>
            <Board
              position={position}
              orientation={Side.White}
              animatePieces
              showMoveHints={false}
            />
          </div>
        )}
        <p
          className="tree-section-caption"
          data-yours={step.yours}
          aria-hidden="true"
        >
          {step.text}
        </p>
      </div>
      <div className="tree-section-tree">
        <Tree step={step} done={at === last} />
      </div>
    </section>
  );
}
