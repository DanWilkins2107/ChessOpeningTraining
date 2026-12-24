import { expect, it } from 'vitest';
import { stubBook } from './stubBook';

const sansAfter = (...line: string[]) => stubBook(line).map(({ san }) => san);

it('has moves for the start and for the line played', () => {
  expect(sansAfter()).toEqual(['e4', 'd4', 'Nf3', 'c4', 'e3', 'g3']);
  expect(sansAfter('e4', 'e5', 'Nf3')).toEqual(['Nc6', 'Nf6', 'd6']);
});

it('has no moves out of book', () => {
  expect(sansAfter('a4')).toEqual([]);
});
