import type { Exercise } from '../../../../shared/Exercise/Exercise';

export type TestLineResult = {
  type: Exercise['type'];
  outcomes: ('rightFirstTry' | 'wrong')[];
};
