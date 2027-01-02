import type { Exercise } from '../Exercise/Exercise.ts';

export type TestLineResult = {
  type: Exercise['type'];
  outcomes: ('rightFirstTry' | 'wrong')[];
};
