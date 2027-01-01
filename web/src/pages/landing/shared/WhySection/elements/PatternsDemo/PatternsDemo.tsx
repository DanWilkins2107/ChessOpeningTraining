import { useEffect, useState } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { Side } from '../../../../../../shared/Side/Side';
import type { Pattern } from '../../../pattern/pattern';
import { AttackMarks } from './elements/AttackMarks/AttackMarks';
import './PatternsDemo.css';

const BEFORE_MOVE_MS = 1100;
const BETWEEN_MOVES_MS = 900;
const PAUSE_MS = 2200;
const AFTER_MOVE_MS = 3400;

export function PatternsDemo({ patterns }: { patterns: Pattern[] }) {
  const [reducedMotion] = useState(prefersReducedMotion);
  const [{ index, move }, setStep] = useState({
    index: 0,
    move: reducedMotion ? patterns[0].positions.length - 1 : 0,
  });
  const pattern = patterns[index];
  const { name, text, positions, highlight } = pattern;
  const finished = move === positions.length - 1;
  const marks = finished
    ? pattern
    : move === highlight?.move
      ? highlight
      : undefined;

  useEffect(() => {
    if (reducedMotion) return;
    const delay = finished
      ? AFTER_MOVE_MS
      : move === 0
        ? BEFORE_MOVE_MS
        : marks
          ? PAUSE_MS
          : BETWEEN_MOVES_MS;
    const timer = setTimeout(() => {
      setStep(
        finished
          ? { index: (index + 1) % patterns.length, move: 0 }
          : { index, move: move + 1 },
      );
    }, delay);
    return () => clearTimeout(timer);
  }, [reducedMotion, index, move, finished, marks, patterns.length]);

  return (
    // Decorative, so screen readers and the tab key skip it.
    <figure className="patterns-demo" inert>
      <Board
        // A new board per pattern, so pieces don't slide between positions.
        key={name}
        position={positions[move]}
        orientation={Side.White}
        animatePieces
        showMoveHints={false}
      >
        {marks && (
          <AttackMarks from={marks.movedTo} targets={marks.attackedSquares} />
        )}
      </Board>
      <figcaption>
        <p className="patterns-demo-name">{name}</p>
        <p>{text}</p>
      </figcaption>
    </figure>
  );
}
