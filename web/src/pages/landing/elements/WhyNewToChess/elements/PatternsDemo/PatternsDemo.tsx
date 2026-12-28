import { useEffect, useState } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { Side } from '../../../../../../shared/Side/Side';
import { AttackMarks } from './elements/AttackMarks/AttackMarks';
import { PATTERNS, type Pattern } from './elements/patterns/patterns.constants';
import './PatternsDemo.css';

const BEFORE_MOVE_MS = 1100;
const AFTER_MOVE_MS = 3400;

type PatternsDemoProps = { patterns?: Pattern[] };

export function PatternsDemo({ patterns = PATTERNS }: PatternsDemoProps) {
  const [reducedMotion] = useState(prefersReducedMotion);
  const [{ index, played }, setStep] = useState({
    index: 0,
    played: reducedMotion,
  });
  const { name, text, before, after, movedTo, attackedSquares } =
    patterns[index];

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setTimeout(
      () =>
        setStep({
          index: played ? (index + 1) % patterns.length : index,
          played: !played,
        }),
      played ? AFTER_MOVE_MS : BEFORE_MOVE_MS,
    );
    return () => clearTimeout(timer);
  }, [reducedMotion, index, played, patterns]);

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
        {played && <AttackMarks from={movedTo} targets={attackedSquares} />}
      </Board>
      <figcaption>
        <p className="patterns-demo-name">{name}</p>
        <p>{text}</p>
      </figcaption>
    </figure>
  );
}
