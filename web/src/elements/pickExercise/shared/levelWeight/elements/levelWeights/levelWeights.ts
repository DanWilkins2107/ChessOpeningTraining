// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';

export const levelWeights: Record<Exercise['type'], number[]> = {
  line: [4, 2, 1, 0.5, 0.5],
  split: [2, 1],
  ownSplit: [2, 1],
  otherColour: [2, 1],
};
