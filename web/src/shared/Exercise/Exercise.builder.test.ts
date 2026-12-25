import type { Exercise } from './Exercise';
import { Side } from '../Side/Side';
import { START_FEN } from '../../tests-shared/startPosition';

export const buildExercise = (overrides: Partial<Exercise> = {}): Exercise => ({
  type: 'line',
  side: Side.White,
  startFen: START_FEN,
  path: [],
  ...overrides,
});
