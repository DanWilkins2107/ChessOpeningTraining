import type { Exercise } from '../../../../shared/Exercise/Exercise';
import { exerciseKey } from './elements/exerciseKey/exerciseKey';

export const sameExercise = (a: Exercise, b: Exercise | undefined): boolean =>
  b !== undefined && exerciseKey(a) === exerciseKey(b);
