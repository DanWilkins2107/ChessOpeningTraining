import { expect, it } from 'vitest';
import { moveSquares } from './moveSquares';

const CASTLING = '4k3/8/8/8/8/8/8/4K2R w K - 0 1';

it('finds where a move starts and ends', () => {
  expect(moveSquares(CASTLING, 'Rh5')).toEqual({ from: 'h1', to: 'h5' });
});

it("follows the king's move when castling", () => {
  expect(moveSquares(CASTLING, 'O-O')).toEqual({ from: 'e1', to: 'g1' });
});

it('finds nothing for a move the position does not allow', () => {
  expect(moveSquares(CASTLING, 'Qh5')).toBeUndefined();
});
