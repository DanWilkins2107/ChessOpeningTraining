import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { PIECES } from '../pieces/pieces.constants';
import { BoardLoading } from './BoardLoading';

it('says the board is loading', () => {
  // Given nothing to draw yet

  // When the loading board renders
  render(<BoardLoading />);

  // Then it announces that the board is on its way
  expect(
    screen.getByRole('status', { name: 'Loading board' }),
  ).toBeInTheDocument();
});

it('fetches every piece image ahead of the board', () => {
  // Given nothing to draw yet

  // When the loading board renders
  render(<BoardLoading />);

  // Then every piece image is already on its way
  const preloaded = [
    ...document.head.querySelectorAll('link[rel="preload"][as="image"]'),
  ].map((link) => link.getAttribute('href'));
  expect(new Set(preloaded)).toEqual(
    new Set(Object.values(PIECES).map(({ image }) => image)),
  );
});
