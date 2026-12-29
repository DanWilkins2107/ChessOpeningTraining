import { useMemo } from 'react';
import { attachConfidences } from '../../shared/attachConfidences/attachConfidences';
import { deriveExercises } from './elements/deriveExercises/deriveExercises';
import type { CombinedMoveTrees } from '../../shared/CombinedMoveTrees/CombinedMoveTrees';
import { useConfidences } from '../../shared/useConfidences/useConfidences';

export function useExercises(trees: CombinedMoveTrees[]) {
  const confidences = useConfidences();
  return useMemo(() => {
    const treesWithConfidences = attachConfidences(trees, confidences);
    return {
      trees: treesWithConfidences,
      exercises: deriveExercises(treesWithConfidences),
    };
  }, [trees, confidences]);
}
