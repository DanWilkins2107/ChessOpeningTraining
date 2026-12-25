import { afterEach, beforeEach, vi } from 'vitest';

// Every test in the file, or describe, runs at midday on this date.
export function registerToday(year: number, month: number, day: number) {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(year, month - 1, day, 12));
  });

  afterEach(() => {
    vi.useRealTimers();
  });
}
