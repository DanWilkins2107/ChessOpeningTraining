import { expect, it } from 'vitest';
import { localDay } from './localDay';

it('formats the local date with padded month and day', () => {
  // Given a local time early on 5 March
  const now = new Date(2026, 2, 5, 0, 30);

  // When it is turned into a day
  const day = localDay(now);

  // Then it is that local date
  expect(day).toBe('2026-03-05');
});

it('keeps two-digit months and days as they are', () => {
  // Given a local time late on 19 December
  const now = new Date(2026, 11, 19, 23, 59);

  // When it is turned into a day
  const day = localDay(now);

  // Then it is that local date, not the next UTC day
  expect(day).toBe('2026-12-19');
});
