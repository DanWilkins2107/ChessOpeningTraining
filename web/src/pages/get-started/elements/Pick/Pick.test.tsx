import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import type { RatingLevel } from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { Pick } from './Pick';

const ITALIAN_GAME = 'Introduction to the Italian Game';
const QUEENS_GAMBIT = "Introduction to the Queen's Gambit";
const CARO_KANN = 'Introduction to the Caro-Kann';
const KING_AND_PAWN = 'King and pawn v king';

it.each<[RatingLevel, string, string, string]>([
  ['under_800', ITALIAN_GAME, "Stopping Scholar's Mate", KING_AND_PAWN],
  ['800_to_1200', ITALIAN_GAME, CARO_KANN, KING_AND_PAWN],
  ['1200_to_1700', QUEENS_GAMBIT, CARO_KANN, 'Queen v pawn about to promote'],
  ['over_1700', QUEENS_GAMBIT, CARO_KANN, 'Winning with rook and pawn v rook'],
])('offers %s one of each kind of tree', (level, white, black, endgame) => {
  // Given a rating level

  // When its trees are offered
  render(<Pick level={level} onNext={() => {}} />, { wrapper: MemoryRouter });

  // Then there is a White opening, a Black one and an endgame, in that order
  const cards = screen.getAllByRole('button').map((card) => card.textContent);
  expect(cards).toEqual([
    `Opening${white}Play as White`,
    `Opening${black}Play as Black`,
    `Endgame${endgame}Play as White`,
  ]);
});
