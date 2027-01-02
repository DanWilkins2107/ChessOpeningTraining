import { expect, it } from 'vitest';
import { moveNumberText } from './moveNumberText';

it("numbers each side's moves", () => {
  // Given the first four plies of a line
  const plies = [0, 1, 2, 3];

  // When each is numbered
  const found = plies.map(moveNumberText);

  // Then both sides share a number, with black's marked by an ellipsis
  expect(found).toEqual(['1.', '1...', '2.', '2...']);
});
