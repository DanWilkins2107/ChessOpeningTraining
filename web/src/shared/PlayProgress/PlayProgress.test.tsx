import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { PlayProgress } from './PlayProgress';

it('marks each segment as done, current or upcoming', () => {
  render(
    <PlayProgress
      heading="Training"
      count="Move 2 of 3"
      label="Moves done"
      done={1}
      total={3}
    />,
  );

  const bar = screen.getByRole('progressbar', { name: 'Moves done' });
  expect(
    [...bar.children].map((segment) => segment.getAttribute('data-state')),
  ).toEqual(['done', 'current', 'upcoming']);
  expect(bar).toHaveAttribute('aria-valuenow', '1');
});
