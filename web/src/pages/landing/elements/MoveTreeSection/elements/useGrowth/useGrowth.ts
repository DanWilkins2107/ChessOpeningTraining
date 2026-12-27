import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { growthSteps } from './elements/growthSteps/growthSteps';

// Steps through the tree growing once started, or goes straight to the finished
// tree with reduced motion.
export function useGrowth(started: boolean) {
  const [at, setAt] = useState(() =>
    prefersReducedMotion() ? growthSteps.length : 0,
  );
  const finished = at === growthSteps.length;
  // The finished tree keeps the last step's moves.
  const { count, line, ms } = growthSteps[finished ? at - 1 : at];

  useEffect(() => {
    if (!started || finished) return;
    const timer = setTimeout(() => setAt(at + 1), ms);
    return () => clearTimeout(timer);
  }, [started, finished, at, ms]);

  return { count, line, finished };
}
