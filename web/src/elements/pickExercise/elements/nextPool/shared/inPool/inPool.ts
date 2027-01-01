import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import { sameExercise } from '../../../../shared/sameExercise/sameExercise';

export const inPool = (exercise: Exercise, pool: Exercise[]) =>
  pool.some((member) => sameExercise(exercise, member));
