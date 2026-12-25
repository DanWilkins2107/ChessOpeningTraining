import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { TestProgress } from './TestProgress';

const segments = () =>
  [...screen.getByRole('progressbar', { name: 'Lines done' }).children].map(
    (segment) => segment.getAttribute('data-state'),
  );

it('shows the line being played', () => {
  render(<TestProgress linesDone={1} total={3} />);

  expect(screen.getByText('Line 2 of 3')).toBeInTheDocument();
  expect(segments()).toEqual(['done', 'current', 'upcoming']);
  expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1');
});

it('shows every line done', () => {
  render(<TestProgress linesDone={3} total={3} />);

  expect(screen.getByText('3 of 3 done')).toBeInTheDocument();
  expect(segments()).toEqual(['done', 'done', 'done']);
});
