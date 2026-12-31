import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../../../../../../../shared/prefersReducedMotion/prefersReducedMotion';

const BEFORE_MOVE_MS = 1100;
const AFTER_MOVE_MS = 3400;

// Plays each pattern's move in turn. With reduced motion, it stays on the first
// pattern with its move played.
export function usePlayPatternsInTurn(patternCount: number) {
  const [reducedMotion] = useState(prefersReducedMotion);
  const [{ index, played }, setStep] = useState({
    index: 0,
    played: reducedMotion,
  });

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setTimeout(
      () =>
        setStep({
          index: played ? (index + 1) % patternCount : index,
          played: !played,
        }),
      played ? AFTER_MOVE_MS : BEFORE_MOVE_MS,
    );
    return () => clearTimeout(timer);
  }, [reducedMotion, index, played, patternCount]);

  return { index, played };
}
