import type { Exercise } from '../Exercise/Exercise';

export type TestLineResult = {
  type: Exercise['type'];
  outcomes: ('rightFirstTry' | 'wrong')[];
};
