import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import { inPool } from '../../shared/inPool/inPool';
import type { TrackedExercise } from '../../shared/TrackedExercise/TrackedExercise';

export const isUntouchedLine = (exercise: TrackedExercise, pool: Exercise[]) =>
  exercise.type === 'line' &&
  exercise.status === 'unseen' &&
  !inPool(exercise, pool);
