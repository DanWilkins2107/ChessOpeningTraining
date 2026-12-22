import { expect, it } from 'vitest';
import { localDay } from './localDay';

it.each([
  [new Date(2026, 0, 5, 0, 0), '2026-01-05'],
  [new Date(2026, 11, 31, 23, 59), '2026-12-31'],
])('gives %s as the local day %s', (date, day) => {
  // Given a moment in the user's timezone

  // When its local day is taken
  const result = localDay(date);

  // Then it is that calendar date, zero-padded
  expect(result).toBe(day);
});
