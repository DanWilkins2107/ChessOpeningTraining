import type { Exercise } from '../../../../shared/Exercise/Exercise';
import type { ExerciseStatus } from '../../../../shared/ExerciseStatus/ExerciseStatus';

export type TrainingSession = {
  exercises: (Exercise & { status: ExerciseStatus })[];
  pool: Exercise[];
  history: Exercise[];
};
