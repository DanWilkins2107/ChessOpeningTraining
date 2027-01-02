import type { Candidate } from '../../shared/Candidate/Candidate';
import type { Exercise } from '../../../../shared/Exercise/Exercise';

export const drawWeighted = (
  candidates: Candidate[],
  roll: number,
): Exercise | undefined => {
  const total = candidates.reduce((sum, { weight }) => sum + weight, 0);
  let left = roll * total;
  for (const { exercise, weight } of candidates) {
    left -= weight;
    if (left < 0) return exercise;
  }
  return candidates.at(-1)?.exercise;
};
