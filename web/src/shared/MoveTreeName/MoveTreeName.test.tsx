import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MoveTreeName } from './MoveTreeName';

it("shows the name with a pawn for the tree's side", () => {
  // Given a black move tree
  // When its name renders
  render(<MoveTreeName name="Najdorf" side="black" />);

  // Then it shows the name and a black pawn
  expect(screen.getByText('Najdorf')).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'black pawn' })).toBeInTheDocument();
});
