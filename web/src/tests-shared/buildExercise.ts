import type { Exercise } from '../elements/Exercise/Exercise';
import { Side } from '../shared/Side/Side';

export const buildExercise = (overrides: Partial<Exercise> = {}): Exercise => ({
  type: 'line',
  side: Side.White,
  path: [],
  ...overrides,
});
