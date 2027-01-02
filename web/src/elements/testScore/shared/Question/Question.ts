// fallow-ignore-file unused-file -- c9404aac 2027-01-29 landed ahead of daily test completion (c9404aac), its first consumer.
import type { TestLineResult } from '../../../../shared/TestLineResult/TestLineResult';

export type Question = {
  outcome: TestLineResult['outcomes'][number];
  weight: number;
};
