import { expect, it } from 'vitest';
import { move } from '../../../../../../../../tests-shared/moveNode';
import { treeOfLines } from './treeOfLines';

it('is empty without any moves', () => {
  expect(treeOfLines([[]])).toEqual([]);
});

it('joins lines up to where they split', () => {
  expect(
    treeOfLines([
      ['e4', 'e5', 'Nf3'],
      ['e4', 'c5'],
    ]),
  ).toEqual([move('e4', move('e5', move('Nf3')), move('c5'))]);
});
