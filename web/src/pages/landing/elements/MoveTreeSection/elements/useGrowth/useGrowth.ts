import { useCallback, useState } from 'react';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { onceInView } from '../../../../shared/onceInView/onceInView';
import { growthSteps } from './elements/growthSteps/growthSteps';

// Grows the tree over and over once the element given `growOnceInView` as its
// ref is on screen, or keeps to the finished tree with reduced motion.
export function useGrowth() {
  const [reducedMotion] = useState(prefersReducedMotion);
  const [stepIndex, setStepIndex] = useState(
    reducedMotion ? growthSteps.length - 1 : 0,
  );
  const { movesInTree, lineIndexes, finished } = growthSteps[stepIndex];

  // Kept the same between renders, as React runs a new ref's cleanup and starts
  // again, which would restart the growth at every step.
  const growOnceInView = useCallback(
    (element: HTMLElement | null) => {
      if (reducedMotion || !element) return;
      let timer: ReturnType<typeof setTimeout>;
      const growFrom = (index: number) => {
        timer = setTimeout(() => {
          const nextIndex = (index + 1) % growthSteps.length;
          setStepIndex(nextIndex);
          growFrom(nextIndex);
        }, growthSteps[index].msUntilNextStep);
      };
      const stopWatching = onceInView(element, () => growFrom(0));
      return () => {
        stopWatching();
        clearTimeout(timer);
      };
    },
    [reducedMotion],
  );

  return { growOnceInView, movesInTree, lineIndexes, finished };
}
