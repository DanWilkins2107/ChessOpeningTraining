import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import { sameExercise } from '../../../sameExercise/sameExercise';

export const holdBack = (
  exercise: Exercise,
  pick: Exercise | undefined,
  sameWeight: number,
  sameTypeWeight: number,
): number =>
  (sameExercise(exercise, pick) ? sameWeight : 1) *
  (exercise.type === pick?.type ? sameTypeWeight : 1);
