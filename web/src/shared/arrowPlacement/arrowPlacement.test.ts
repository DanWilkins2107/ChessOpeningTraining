import { Chess } from 'chess.ts';
import { expect, it } from 'vitest';
import { Side } from '../Side/Side';
import { arrowPlacement } from './arrowPlacement';

const startFen = new Chess().fen();

it.each([
  [Side.White, 'translate(4.5 6.5) rotate(-90)'],
  [Side.Black, 'translate(3.5 1.5) rotate(90)'],
])('points along the move, seen from the %s side', (side, transform) => {
  expect(arrowPlacement(startFen, 'e4', side)).toEqual({
    length: 2,
    transform,
  });
});

it('places nothing for an illegal move', () => {
  expect(arrowPlacement(startFen, 'e5', Side.White)).toBeNull();
});
