// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../Exercise/Exercise';

export type PickedExercise = Exercise & {
  type: Exclude<Exercise['type'], 'ownSplit'>;
};
