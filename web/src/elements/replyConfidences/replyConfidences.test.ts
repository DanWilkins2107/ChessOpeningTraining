import { expect, it } from 'vitest';
import { replyConfidences } from './replyConfidences';
import { move, rated } from '../../tests-shared/moveNode';

it('reads every reply to the move', () => {
  // Given 1.e4 with replies rated 2 and unrated

  // When the replies to 1.e4 are read
  const confidences = replyConfidences(
    [move('e4', rated(2, 'e5'), move('c5'))],
    ['e4'],
  );

  // Then the unrated reply counts as 0
  expect(confidences).toEqual([2, 0]);
});

it('has none when the move is missing from the tree', () => {
  // Given a tree without 1.e4

  // When the replies to 1.e4 are read
  const confidences = replyConfidences(
    [rated(5, 'd4', rated(1, 'd5'))],
    ['e4'],
  );

  // Then there are none
  expect(confidences).toEqual([]);
});

it('reads the first moves when the path is empty', () => {
  // Given first moves 1.e4 at 3 and an unrated 1.d4

  // When the moves before anything is played are read
  const confidences = replyConfidences([rated(3, 'e4'), move('d4')], []);

  // Then both are read
  expect(confidences).toEqual([3, 0]);
});
