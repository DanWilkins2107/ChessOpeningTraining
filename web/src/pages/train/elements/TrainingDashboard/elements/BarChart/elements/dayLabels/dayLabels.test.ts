import { expect, it } from 'vitest';
import { dayLabels } from './dayLabels';
import { registerToday } from '../../../../../../tests-shared/registerToday';

registerToday(2026, 12, 1);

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
