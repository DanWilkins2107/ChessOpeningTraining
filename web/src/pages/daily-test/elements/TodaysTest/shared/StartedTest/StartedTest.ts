import type { TestLine } from '../../../../../../../../supabase/functions/start-daily-test/TestLine';
import type { SavedProgress } from '../SavedProgress/SavedProgress';

export type StartedTest = SavedProgress & {
  lines: TestLine[];
  score: number | null;
};
