import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MoveTreesCard } from './MoveTreesCard';

it('shows its contents', () => {
  // Given a card holding a folder name
  render(<MoveTreesCard>Najdorf</MoveTreesCard>);

  // When the card renders

  // Then the folder name shows
  expect(screen.getByText('Najdorf')).toBeInTheDocument();
});
