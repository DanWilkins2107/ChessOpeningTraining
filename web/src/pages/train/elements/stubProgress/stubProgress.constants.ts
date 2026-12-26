import type { DailyTestState } from '../../../../shared/DailyTestState/DailyTestState';

// Stands in until the page reads the user's own progress.
export const STUB_MOVES_TODAY = 38;
export const STUB_DAILY_TEST: DailyTestState = {
  status: 'in_progress',
  linesDone: 4,
};
