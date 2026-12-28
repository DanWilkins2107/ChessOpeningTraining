import type { DailyTestState } from '../../../../shared/DailyTestState/DailyTestState';
import { localDay } from '../../../../shared/localDay/localDay';

const KEY = 'dailyTestStatus';

type Status = DailyTestState['status'];

export function rememberDailyTest(status: Status) {
  localStorage.setItem(KEY, `${localDay(new Date())} ${status}`);
}

// What today's test looked like when last seen on this device, so its skeleton
// can be the right height.
export function rememberedDailyTest(): Status {
  const [day, status] = (localStorage.getItem(KEY) ?? '').split(' ');
  return day === localDay(new Date()) ? (status as Status) : 'not_started';
}
