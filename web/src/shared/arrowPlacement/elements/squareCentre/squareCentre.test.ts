import { expect, it } from 'vitest';
import { squareCentre } from './squareCentre';

it.each([
  ['a1', 'white', { x: 0.5, y: 7.5 }],
  ['a1', 'black', { x: 7.5, y: 0.5 }],
  ['e4', 'white', { x: 4.5, y: 4.5 }],
  ['g2', 'black', { x: 1.5, y: 1.5 }],
] as const)(
  'finds the centre of %s from the %s side',
  (square, side, centre) => {
    expect(squareCentre(square, side)).toEqual(centre);
  },
);
