import { afterEach, beforeEach, vi } from 'vitest';

export function registerToday(year: number, month: number, day: number) {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(year, month - 1, day, 12));
  });

  afterEach(() => {
    vi.useRealTimers();
  });
}
