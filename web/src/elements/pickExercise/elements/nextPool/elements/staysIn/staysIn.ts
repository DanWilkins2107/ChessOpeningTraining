import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import { inPool } from '../../shared/inPool/inPool';
import type { TrackedExercise } from '../../shared/TrackedExercise/TrackedExercise';

export const staysIn = (exercise: TrackedExercise, pool: Exercise[]) =>
  exercise.status === 'active' ||
  (exercise.status === 'unseen' && inPool(exercise, pool));
