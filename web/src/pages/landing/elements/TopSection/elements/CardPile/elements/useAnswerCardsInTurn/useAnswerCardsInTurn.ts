import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../../../../../../../shared/prefersReducedMotion/prefersReducedMotion';

const ASKED_MS = 1700;
const ANSWERED_MS = 1500;

// Answers each card in turn. With reduced motion, it stays on the first card,
// answered.
export function useAnswerCardsInTurn(piecesReady: boolean) {
  const [reducedMotion] = useState(prefersReducedMotion);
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

  return { turn, answered };
}
