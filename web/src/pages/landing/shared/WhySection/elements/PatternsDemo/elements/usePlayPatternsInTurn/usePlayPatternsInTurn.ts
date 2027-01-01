import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import type { Pattern } from '../../../../../pattern/pattern';

const BEFORE_MOVE_MS = 1100;
const AFTER_MOVE_MS = 3400;

// Plays each pattern's move in turn. With reduced motion, it stays on the first
// pattern with its move played.
export function usePlayPatternsInTurn(patterns: Pattern[]) {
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
          index: played ? (index + 1) % patterns.length : index,
          played: !played,
        }),
      played ? AFTER_MOVE_MS : BEFORE_MOVE_MS,
    );
    return () => clearTimeout(timer);
  }, [reducedMotion, index, played, patterns]);

  return { index, played };
}
