import type { DailyTestState } from '../../../../shared/DailyTestState/DailyTestState';

// Stands in until the page reads the user's own progress. The lists cover the
// last 7 days, oldest first, ending today.
export const STUB_MOVES = [31, 54, 0, 22, 67, 45, 38];
export const STUB_SCORES = [70, 80, null, 60, 90, 80, null];
export const STUB_ACCURACY = 84;
export const STUB_STREAK_DAYS = 4;
export const STUB_DAILY_TEST: DailyTestState = {
  status: 'in_progress',
  linesDone: 4,
};
