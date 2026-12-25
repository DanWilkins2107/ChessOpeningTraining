import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { RepertoireCardLoading } from './RepertoireCardLoading';

it('shows three placeholder rows while loading', () => {
  // Given the repertoire is loading
  render(<RepertoireCardLoading />);

  // When the placeholder renders

  // Then it holds three rows, each with a tile and a name
  const status = screen.getByRole('status', { name: 'Loading repertoire' });
  const rows = status.querySelectorAll('.repertoire-card-loading-row');
  expect(rows).toHaveLength(3);
  for (const row of rows) {
    expect(
      row.querySelector('.repertoire-card-loading-tile'),
    ).toBeInTheDocument();
    expect(
      row.querySelector('.repertoire-card-loading-name'),
    ).toBeInTheDocument();
  }
});
