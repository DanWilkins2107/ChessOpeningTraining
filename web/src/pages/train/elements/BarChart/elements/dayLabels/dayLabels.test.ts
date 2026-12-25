import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { dayLabels } from './dayLabels';

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 1, 12));
});

afterEach(() => {
  vi.useRealTimers();
});

it.each([
  [0, 'Today', 'Tuesday 1 December'],
  [2, 'Sun', 'Sunday 29 November'],
])('labels %s days ago as %s, in full %s', (daysAgo, short, long) => {
  // Given today is Tuesday 1 December

  // When that day is labelled
  const labels = dayLabels(daysAgo);

  // Then it has both names
  expect(labels).toEqual({ short, long });
});
