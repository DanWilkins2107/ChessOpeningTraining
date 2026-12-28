import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { growthSteps } from './elements/growthSteps/growthSteps';

// Grows the tree over and over once started, or keeps to the finished tree with
// reduced motion.
export function useGrowth(started: boolean) {
  const [reducedMotion] = useState(prefersReducedMotion);
  const [stepIndex, setStepIndex] = useState(
    reducedMotion ? growthSteps.length - 1 : 0,
  );
  const { movesInTree, lineIndexes, finished, msUntilNextStep } =
    growthSteps[stepIndex];

  useEffect(() => {
    if (!started || reducedMotion) return;
    const timer = setTimeout(
      () => setStepIndex((stepIndex + 1) % growthSteps.length),
      msUntilNextStep,
    );
    return () => clearTimeout(timer);
  }, [started, reducedMotion, stepIndex, msUntilNextStep]);

  return { movesInTree, lineIndexes, finished };
}
