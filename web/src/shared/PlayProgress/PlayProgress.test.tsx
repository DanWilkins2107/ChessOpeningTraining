import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { PlayProgress } from './PlayProgress';

it('marks each segment as done, current or upcoming', () => {
  render(
    <PlayProgress
      tone="ink"
      heading="Daily test"
      count="Line 2 of 3"
      bar={{ label: 'Lines done', done: 1, total: 3 }}
    />,
  );

  const bar = screen.getByRole('progressbar', { name: 'Lines done' });
  expect(
    [...bar.children].map((segment) => segment.getAttribute('data-state')),
  ).toEqual(['done', 'current', 'upcoming']);
  expect(bar).toHaveAttribute('aria-valuenow', '1');
});
