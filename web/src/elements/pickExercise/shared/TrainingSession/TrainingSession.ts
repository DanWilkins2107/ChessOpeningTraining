// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../../../../shared/Exercise/Exercise';
import type { ExerciseStatus } from '../../../../shared/ExerciseStatus/ExerciseStatus';

export type TrainingSession = {
  exercises: (Exercise & { status: ExerciseStatus })[];
  pool: Exercise[];
  history: Exercise[];
};
