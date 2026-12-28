// fallow-ignore-file unused-file -- c9404aac 2027-01-29 landed ahead of daily test completion (c9404aac), its first consumer.
import type { Exercise } from '../../../../shared/Exercise/Exercise';

export type TestLineResult = {
  type: Exercise['type'];
  outcomes: ('rightFirstTry' | 'wrong' | 'unanswered')[];
};
