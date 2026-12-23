import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { PlayedMoves } from './PlayedMoves';

it('pairs the moves by number, leaving a gap for a missing reply', () => {
  render(<PlayedMoves moves={['e4', 'e5', 'Nf3']} />);

  expect(screen.getAllByRole('listitem').map((row) => row.textContent)).toEqual(
    ['1.e4e5', '2.Nf3'],
  );
});
