import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { DailyTestPanel } from './DailyTestPanel';

it.each([
  [{ status: 'not_started' }, 'Not started', 'Start test'],
  [{ status: 'in_progress', linesDone: 4 }, '4 of 10 done', 'Resume test'],
  [{ status: 'done', score: 90 }, 'Done · 90%', 'View result'],
] as const)('with today at %o, says "%s"', (test, status, action) => {
  // Given today's test at that point
  render(<DailyTestPanel test={test} />, { wrapper: MemoryRouter });

  // When the panel renders

  // Then it says so and links to the daily test
  expect(
    screen.getByRole('region', { name: 'Daily test' }),
  ).toBeInTheDocument();
  expect(screen.getByText(status)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: action })).toHaveAttribute(
    'href',
    '/daily-test',
  );
});
