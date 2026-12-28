import { expect, it } from 'vitest';
import { Side } from '../Side/Side';
import { squareCentre } from './squareCentre';

it.each([
  { square: 'a8', side: Side.White, centre: { x: 0.5, y: 0.5 } },
  { square: 'f3', side: Side.White, centre: { x: 5.5, y: 5.5 } },
  { square: 'a8', side: Side.Black, centre: { x: 7.5, y: 7.5 } },
  { square: 'f3', side: Side.Black, centre: { x: 2.5, y: 2.5 } },
])('finds the centre of $square for $side', ({ square, side, centre }) => {
  expect(squareCentre(square, side)).toEqual(centre);
});
