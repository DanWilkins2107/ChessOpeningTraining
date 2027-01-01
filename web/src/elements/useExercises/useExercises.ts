import { useMemo } from 'react';
import type { CombinedMoveTrees } from '../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { Confidence } from '../../shared/Confidence/Confidence';
import { exerciseDeriver } from './elements/exerciseDeriver/exerciseDeriver';

export function useExercises(
  trees: CombinedMoveTrees[],
  confidences: Confidence[],
) {
  const deriveFromConfidences = useMemo(() => exerciseDeriver(trees), [trees]);
  return useMemo(
    () => deriveFromConfidences(confidences),
    [deriveFromConfidences, confidences],
  );
}
