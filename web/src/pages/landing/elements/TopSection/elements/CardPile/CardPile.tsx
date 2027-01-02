import { useEffect, useState } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { CARDS } from './elements/cards/cards.constants';
import { usePiecesReady } from './elements/usePiecesReady/usePiecesReady';
import { ANSWERED_MS, ASKED_MS } from './CardPile.constants';
import './CardPile.css';

export function CardPile() {
  const [reducedMotion] = useState(prefersReducedMotion);
  const piecesReady = usePiecesReady();
  const [{ turn, answered }, setStep] = useState({
    turn: 0,
    answered: reducedMotion,
  });

  useEffect(() => {
    if (reducedMotion || !piecesReady) return;
    const timer = setTimeout(
      () => setStep({ turn: answered ? turn + 1 : turn, answered: !answered }),
      answered ? ANSWERED_MS : ASKED_MS,
    );
    return () => clearTimeout(timer);
  }, [reducedMotion, piecesReady, turn, answered]);

  return (
    // Decorative, so screen readers and the tab key skip it.
    <div className="card-pile" data-ready={piecesReady} inert>
      {CARDS.map((card, index) => {
        const depth = (index + turn * (CARDS.length - 1)) % CARDS.length;
        const tucked = turn > 0 && depth === CARDS.length - 1;
        // A card keeps its answer while it moves to the back.
        const showAnswer = tucked || (depth === 0 && answered);
        return (
          <div
            key={index}
            className="card-pile-card"
            data-depth={depth}
            data-tucked={tucked}
          >
            <Board
              position={showAnswer ? card.answeredPosition : card.askedPosition}
              orientation={card.side}
              animatePieces
              showMoveHints={false}
            />
            <p className="card-pile-question">
              {card.question}
              <span className="card-pile-tick" data-shown={showAnswer}>
                ✓
              </span>
            </p>
          </div>
        );
      })}
    </div>
  );
}
