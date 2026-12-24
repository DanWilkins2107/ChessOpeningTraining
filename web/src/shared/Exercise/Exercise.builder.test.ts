import type { Exercise } from './Exercise';
import { Side } from '../Side/Side';

export const buildExercise = (overrides: Partial<Exercise> = {}): Exercise => ({
  type: 'line',
  side: Side.White,
  path: [],
  ...overrides,
});
