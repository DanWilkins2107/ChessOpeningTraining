import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../tests-shared/moveNode';
import { makeMainLine } from './makeMainLine';

it('puts every move of the line first among its siblings', () => {
  // Given 1. d4 d5 (1. c4) (1. e4 e5 (1... c6) (1... c5 2. Nf3 (2. c3 d5)))
  const tree = [
    move('d4', move('d5')),
    move('c4'),
    move(
      'e4',
      move('e5'),
      move('c6'),
      move('c5', move('Nf3'), move('c3', move('d5'))),
    ),
  ];

  // When 2. c3 is made the main line
  const found = makeMainLine(tree, ['e4', 'c5', 'c3']);

  // Then e4, c5 and c3 each come first, with the rest in their old order
  expect(found).toEqual([
    move(
      'e4',
      move('c5', move('c3', move('d5')), move('Nf3')),
      move('e5'),
      move('c6'),
    ),
    move('d4', move('d5')),
    move('c4'),
  ]);
});

it('moves an earlier sideline up when the last move is already first', () => {
  const tree = [move('e4', move('e5'), move('c5', move('Nf3')))];

  expect(makeMainLine(tree, ['e4', 'c5', 'Nf3'])).toEqual([
    move('e4', move('c5', move('Nf3')), move('e5')),
  ]);
});

it.each([
  ['a line that is already the main line', ['e4', 'e5']],
  ['the start position', []],
])('returns the same tree for %s', (_, line) => {
  const tree = [move('e4', move('e5'), move('c5'))];

  expect(makeMainLine(tree, line)).toBe(tree);
});

it('leaves the given tree unchanged', () => {
  const tree = [move('e4', move('e5'), move('c5'))];

  makeMainLine(tree, ['e4', 'c5']);

  expect(tree).toEqual([move('e4', move('e5'), move('c5'))]);
});

it('throws for a move that is not in the tree', () => {
  expect(() => makeMainLine([move('e4')], ['e4', 'c5'])).toThrow(
    'c5 is not in the tree',
  );
});
