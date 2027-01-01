import { useMemo } from 'react';
import { attachConfidences } from '../../shared/attachConfidences/attachConfidences';
import { deriveExercises } from './elements/deriveExercises/deriveExercises';
import type { CombinedMoveTrees } from '../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { Confidence } from '../../shared/Confidence/Confidence';

export function useExercises(
  trees: CombinedMoveTrees[],
  confidences: Confidence[],
) {
  return useMemo(() => {
    const treesWithConfidences = attachConfidences(trees, confidences);
    return {
      trees: treesWithConfidences,
      exercises: deriveExercises(treesWithConfidences),
    };
  }, [trees, confidences]);
}
