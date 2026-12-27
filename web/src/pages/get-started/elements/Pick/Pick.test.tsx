import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { Pick } from './Pick';

it('offers only the trees for their rating, with openings first', () => {
  // Given a rating level

  // When its trees are offered
  render(<Pick level="over_1700" onNext={() => {}} />, {
    wrapper: MemoryRouter,
  });

  // Then each card shows its tree's kind, name and side
  const cards = screen.getAllByRole('button').map((card) => card.textContent);
  expect(cards).toEqual([
    'OpeningSicilian NajdorfPlay as Black',
    "OpeningQueen's GambitPlay as White",
    'OpeningCaro-Kann DefencePlay as Black',
    'EndgameRook endgame: the bridgePlay as White',
  ]);
});
