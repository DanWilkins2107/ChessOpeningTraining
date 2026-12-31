import { useMemo } from 'react';
import type { CombinedMoveTrees } from '../../shared/CombinedMoveTrees/CombinedMoveTrees';
import { exerciseDeriver } from './elements/exerciseDeriver/exerciseDeriver';
import { useConfidences } from '../../shared/useConfidences/useConfidences';

export function useExercises(trees: CombinedMoveTrees[]) {
  const confidences = useConfidences();
  const derive = useMemo(() => exerciseDeriver(trees), [trees]);
  return useMemo(() => derive(confidences), [derive, confidences]);
}
