import { useEffect, useState } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { Side } from '../../../../../../shared/Side/Side';
import { squareCentre } from '../../../../../../shared/squareCentre/squareCentre';
import { PATTERNS } from './elements/patterns/patterns.constants';
import './PatternsDemo.css';

const BEFORE_MS = 1100;
const PLAYED_MS = 3400;

export function PatternsDemo() {
  const [still] = useState(prefersReducedMotion);
  const [{ index, played }, setStep] = useState({ index: 0, played: still });
  const { name, text, before, after, movedTo, attacks } = PATTERNS[index];
  const start = squareCentre(movedTo, Side.White);

  useEffect(() => {
    if (still) return;
    const timer = setTimeout(
      () =>
        setStep({
          index: played ? (index + 1) % PATTERNS.length : index,
          played: !played,
        }),
      played ? PLAYED_MS : BEFORE_MS,
    );
    return () => clearTimeout(timer);
  }, [still, index, played]);

  return (
    // Decorative, so screen readers and the tab key skip it.
    <figure className="patterns-demo" inert>
      <Board
        // A new board per pattern, so pieces don't slide between positions.
        key={name}
        position={played ? after : before}
        orientation={Side.White}
        animatePieces
        showMoveHints={false}
      >
        {played && (
          <svg className="patterns-demo-attack" viewBox="0 0 8 8">
            {attacks.map((target) => {
              const { x, y } = squareCentre(target, Side.White);
              return (
                <g key={target} data-target={target}>
                  <rect x={x - 0.5} y={y - 0.5} width="1" height="1" />
                  <line x1={start.x} y1={start.y} x2={x} y2={y} />
                </g>
              );
            })}
          </svg>
        )}
      </Board>
      <figcaption>
        <p className="patterns-demo-name">{name}</p>
        <p>{text}</p>
      </figcaption>
    </figure>
  );
}
