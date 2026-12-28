import type { Exercise } from '../../../../shared/Exercise/Exercise';
import { sameExercise } from '../sameExercise/sameExercise';

export const recencyWeight = (
  exercise: Exercise,
  history: Exercise[],
): number =>
  holdBack(exercise, history.at(-1), 0.01, 0.6) *
  holdBack(exercise, history.at(-2), 0.1, 0.8);

const holdBack = (
  exercise: Exercise,
  pick: Exercise | undefined,
  sameWeight: number,
  sameTypeWeight: number,
): number =>
  (sameExercise(exercise, pick) ? sameWeight : 1) *
  (exercise.type === pick?.type ? sameTypeWeight : 1);
