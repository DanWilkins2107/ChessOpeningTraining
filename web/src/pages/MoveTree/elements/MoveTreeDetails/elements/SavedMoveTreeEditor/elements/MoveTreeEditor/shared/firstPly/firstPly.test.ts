import { expect, it } from 'vitest';
import { BLACK_FIRST_FEN } from '../../../../../../../../../../tests-shared/blackFirstPosition';
import { firstPly } from './firstPly';

it('counts from move 1 without a start FEN', () => {
  expect(firstPly()).toBe(0);
});

it("counts from the start FEN's move and side", () => {
  // Given positions with each side to move on move 4
  const blackFirst = BLACK_FIRST_FEN;
  const whiteFirst = BLACK_FIRST_FEN.replace(' b ', ' w ');

  // Then six plies come before White's 4th move, and seven before Black's
  expect(firstPly(whiteFirst)).toBe(6);
  expect(firstPly(blackFirst)).toBe(7);
});
