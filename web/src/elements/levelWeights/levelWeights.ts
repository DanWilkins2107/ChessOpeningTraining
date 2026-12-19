// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { PickedExercise } from '../PickedExercise/PickedExercise';

export const levelWeights: Record<PickedExercise['type'], number[]> = {
  line: [4, 2, 1, 0.5, 0.5],
  split: [2, 1],
  otherColour: [2, 1],
};
