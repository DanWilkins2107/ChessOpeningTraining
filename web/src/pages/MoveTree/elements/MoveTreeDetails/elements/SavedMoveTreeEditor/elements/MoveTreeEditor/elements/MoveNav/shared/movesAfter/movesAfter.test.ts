import { expect, it } from 'vitest';
import { ITALIAN } from '../../../../../../../../../../tests-shared/editorState';
import { movesAfter } from './movesAfter';

it('gives the first moves for the start position', () => {
  expect(movesAfter(ITALIAN, [])).toBe(ITALIAN);
});

it('gives the replies to a move', () => {
  expect(movesAfter(ITALIAN, ['e4']).map(({ san }) => san)).toEqual([
    'e5',
    'c5',
  ]);
});

it('gives nothing for a line the tree does not have', () => {
  expect(movesAfter(ITALIAN, ['d4'])).toEqual([]);
});
