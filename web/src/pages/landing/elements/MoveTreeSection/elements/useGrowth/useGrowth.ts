import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { growthSteps } from './elements/growthSteps/growthSteps';

// Steps through the tree growing once started, or goes straight to the finished
// tree with reduced motion.
export function useGrowth(started: boolean) {
  const [stepIndex, setStepIndex] = useState(() =>
    prefersReducedMotion() ? growthSteps.length : 0,
  );
  const finished = stepIndex === growthSteps.length;
  // The finished tree keeps the last step's moves.
  const { movesInTree, lineIndexes, msUntilNextStep } =
    growthSteps[finished ? stepIndex - 1 : stepIndex];

  useEffect(() => {
    if (!started || finished) return;
    const timer = setTimeout(
      () => setStepIndex(stepIndex + 1),
      msUntilNextStep,
    );
    return () => clearTimeout(timer);
  }, [started, finished, stepIndex, msUntilNextStep]);

  return { movesInTree, lineIndexes, finished };
}
