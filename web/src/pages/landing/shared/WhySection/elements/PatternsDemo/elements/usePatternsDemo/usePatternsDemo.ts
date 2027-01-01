import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import type { Pattern } from '../../../../../pattern/pattern';
import { attackAfter } from './elements/attackAfter/attackAfter';
import { delayAfter } from './elements/delayAfter/delayAfter';
import { moveCount } from './shared/moveCount/moveCount';

// Plays each pattern in turn, on a loop. With reduced motion nothing plays, and
// the first pattern shows its last position.
export function usePatternsDemo(patterns: Pattern[]) {
  const [reducedMotion] = useState(prefersReducedMotion);
  const [{ index, movesPlayed }, setStep] = useState({
    index: 0,
    movesPlayed: reducedMotion ? moveCount(patterns[0]) : 0,
  });
  const pattern = patterns[index];

  useEffect(() => {
    if (reducedMotion) return;
    const showNextStep = () =>
      setStep(
        movesPlayed === moveCount(pattern)
          ? { index: (index + 1) % patterns.length, movesPlayed: 0 }
          : { index, movesPlayed: movesPlayed + 1 },
      );
    const timer = setTimeout(showNextStep, delayAfter(pattern, movesPlayed));
    return () => clearTimeout(timer);
  }, [reducedMotion, index, movesPlayed, pattern, patterns.length]);

  return {
    pattern,
    position: pattern.positions[movesPlayed],
    attackToMark: attackAfter(pattern, movesPlayed),
  };
}
