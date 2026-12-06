import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MoveTreeLayout } from './MoveTreeLayout';

it('shows a placeholder board when given no board', () => {
  render(<MoveTreeLayout>Panel</MoveTreeLayout>);

  expect(
    screen.getByRole('status', { name: 'Loading board' }),
  ).toBeInTheDocument();
  expect(screen.getByText('Panel')).toBeInTheDocument();
});

it('shows the board it is given', () => {
  render(<MoveTreeLayout board={<p>The board</p>}>Panel</MoveTreeLayout>);

  expect(screen.getByText('The board')).toBeInTheDocument();
  expect(
    screen.queryByRole('status', { name: 'Loading board' }),
  ).not.toBeInTheDocument();
});
