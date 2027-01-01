import type { DailyTestState } from '../../../../../../../../../../shared/DailyTestState/DailyTestState';
import { DAILY_TEST_LINES } from '../../../../../../../../../../shared/dailyTestLines/dailyTestLines.constants';

export function statusText(test: DailyTestState) {
  if (test.status === 'not_started') return 'Not started';
  if (test.status === 'in_progress')
    return `${test.linesDone} of ${DAILY_TEST_LINES} done`;
  return `Done · ${test.score}%`;
}
