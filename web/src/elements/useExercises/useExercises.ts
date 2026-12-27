import { useMemo } from 'react';
import { attachConfidences } from './elements/attachConfidences/attachConfidences';
import { deriveExercises } from './elements/deriveExercises/deriveExercises';
import type { CombinedMoveTrees } from '../../shared/CombinedMoveTrees/CombinedMoveTrees';
import { useConfidences } from '../../shared/useConfidences/useConfidences';

export function useExercises(trees: CombinedMoveTrees[]) {
  const confidences = useConfidences();
  return useMemo(() => {
    const rated = attachConfidences(trees, confidences);
    return { trees: rated, exercises: deriveExercises(rated) };
  }, [trees, confidences]);
}
