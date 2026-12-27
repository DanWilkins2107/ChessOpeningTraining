import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../../../../shared/prefersReducedMotion/prefersReducedMotion';

// Loops through the steps, holding each for its own time. Someone who prefers
// less motion gets the still step instead.
export function useSteps(holds: number[], still: number) {
  const [step, setStep] = useState(prefersReducedMotion() ? still : 0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = setTimeout(
      () => setStep((step + 1) % holds.length),
      holds[step],
    );
    return () => clearTimeout(timer);
  }, [step, holds]);
  return step;
}
