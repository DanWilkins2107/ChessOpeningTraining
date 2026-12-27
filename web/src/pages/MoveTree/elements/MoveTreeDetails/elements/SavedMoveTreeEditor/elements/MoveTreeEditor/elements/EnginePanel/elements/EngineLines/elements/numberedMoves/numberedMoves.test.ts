import { expect, it } from 'vitest';
import { numberedMoves } from './numberedMoves';

it('numbers each white move when white starts the line', () => {
  expect(
    numberedMoves('4k3/8/8/8/8/8/8/4K3 w - - 0 4', ['Kd1', 'Kd8', 'Ke1']),
  ).toEqual([
    { san: 'Kd1', number: '4.' },
    { san: 'Kd8' },
    { san: 'Ke1', number: '5.' },
  ]);
});

it('numbers the first move too when black starts the line', () => {
  expect(
    numberedMoves('4k3/8/8/8/8/8/8/4K3 b - - 0 4', ['Kd8', 'Ke1', 'Ke8']),
  ).toEqual([
    { san: 'Kd8', number: '4...' },
    { san: 'Ke1', number: '5.' },
    { san: 'Ke8' },
  ]);
});
