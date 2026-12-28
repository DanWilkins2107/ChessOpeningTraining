import { useEffect, useState } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { Side } from '../../../../../../shared/Side/Side';
import { AttackMarks } from './elements/AttackMarks/AttackMarks';
import { PATTERNS } from './elements/patterns/patterns.constants';
import './PatternsDemo.css';

const BEFORE_MOVE_MS = 1100;
const BETWEEN_MOVES_MS = 900;
const KEY_MOVE_MS = 2200;
const AFTER_MOVE_MS = 3400;

export function PatternsDemo({ patterns = PATTERNS }) {
  const [reducedMotion] = useState(prefersReducedMotion);
  const [{ index, movesPlayed }, setStep] = useState({
    index: 0,
    movesPlayed: reducedMotion ? patterns[0].positions.length - 1 : 0,
  });
  const { name, text, positions, movedTo, attackedSquares, keyMove } =
    patterns[index];
  const played = movesPlayed === positions.length - 1;
  const onKeyMove = movesPlayed === keyMove?.count;

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setTimeout(
      () =>
        setStep(
          played
            ? { index: (index + 1) % patterns.length, movesPlayed: 0 }
            : { index, movesPlayed: movesPlayed + 1 },
        ),
      played
        ? AFTER_MOVE_MS
        : movesPlayed === 0
          ? BEFORE_MOVE_MS
          : onKeyMove
            ? KEY_MOVE_MS
            : BETWEEN_MOVES_MS,
    );
    return () => clearTimeout(timer);
  }, [reducedMotion, index, movesPlayed, played, onKeyMove, patterns]);

  return (
    // Decorative, so screen readers and the tab key skip it.
    <figure className="patterns-demo" inert>
      <Board
        // A new board per pattern, so pieces don't slide between positions.
        key={name}
        position={positions[movesPlayed]}
        orientation={Side.White}
        animatePieces
        showMoveHints={false}
      >
        {onKeyMove && (
          <AttackMarks
            from={keyMove.movedTo}
            targets={keyMove.attackedSquares}
          />
        )}
        {played && <AttackMarks from={movedTo} targets={attackedSquares} />}
      </Board>
      <figcaption>
        <p className="patterns-demo-name">{name}</p>
        <p>{text}</p>
      </figcaption>
    </figure>
  );
}
