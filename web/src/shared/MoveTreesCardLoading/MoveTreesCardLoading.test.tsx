import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MoveTreesCardLoading } from './MoveTreesCardLoading';

it('shows three placeholder rows while loading', () => {
  // Given the move trees are loading
  render(<MoveTreesCardLoading />);

  // When the placeholder renders

  // Then it holds three rows, each with a tile and a name
  const status = screen.getByRole('status', { name: 'Loading move trees' });
  const rows = status.querySelectorAll('.move-trees-card-loading-row');
  expect(rows).toHaveLength(3);
  for (const row of rows) {
    expect(
      row.querySelector('.move-trees-card-loading-tile'),
    ).toBeInTheDocument();
    expect(
      row.querySelector('.move-trees-card-loading-name'),
    ).toBeInTheDocument();
  }
});
