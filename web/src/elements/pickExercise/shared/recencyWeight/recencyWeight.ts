import type { Exercise } from '../../../../shared/Exercise/Exercise';
import { holdBack } from './elements/holdBack/holdBack';

export const recencyWeight = (
  exercise: Exercise,
  history: Exercise[],
): number =>
  holdBack(exercise, history.at(-1), 0.01, 0.6) *
  holdBack(exercise, history.at(-2), 0.1, 0.8);
