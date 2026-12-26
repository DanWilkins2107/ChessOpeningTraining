import { expect, it } from 'vitest';
import { BLACK_FIRST_FEN, START_FEN } from '../../tests-shared/startPosition';
import { whoseMove } from './whoseMove';

it.each([
  ['white', 'white first', START_FEN, ['own', 'opponent', 'own']],
  ['black', 'white first', START_FEN, ['opponent', 'own', 'opponent']],
  ['white', 'black first', BLACK_FIRST_FEN, ['opponent', 'own', 'opponent']],
  ['black', 'black first', BLACK_FIRST_FEN, ['own', 'opponent', 'own']],
] as const)('alternates for %s with %s', (side, _, startFen, expected) => {
  // Given 0, 1 and 2 moves played from the start

  // When the side to move is found
  const found = [0, 1, 2].map((played) => whoseMove(side, startFen, played));

  // Then the FEN says who starts, and the sides alternate
  expect(found).toEqual(expected);
});
