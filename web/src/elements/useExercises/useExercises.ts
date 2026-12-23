// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { useMemo } from 'react';
import { attachConfidences } from '../attachConfidences/attachConfidences';
import { deriveExercises } from '../deriveExercises/deriveExercises';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import type { Side } from '../../shared/Side/Side';
import { useConfidences } from '../useConfidences/useConfidences';

// The exercises in the combined trees, derived again whenever a confidence changes.
export function useExercises(trees: Record<Side, MoveNode[]>) {
  const confidences = useConfidences();
  return useMemo(
    () => deriveExercises(attachConfidences(trees, confidences)),
    [trees, confidences],
  );
}
