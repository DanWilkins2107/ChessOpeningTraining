import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../tests-shared/moveNode';
import { promoteMove } from './promoteMove';

it('swaps a move with the sibling before it, leaving its line in place', () => {
  // Given 1. d4 (1. e4 e5 (1... c6) (1... c5 2. Nf3) (1... d5))
  const tree = [
    move('d4'),
    move('e4', move('e5'), move('c6'), move('c5', move('Nf3')), move('d5')),
  ];

  // When 1... c5 is promoted
  const found = promoteMove(tree, ['e4', 'c5']);

  // Then it passes only c6, and e4 stays a sideline
  expect(found).toEqual([
    move('d4'),
    move('e4', move('e5'), move('c5', move('Nf3')), move('c6'), move('d5')),
  ]);
});

it('promotes a first move', () => {
  const tree = [move('e4', move('e5')), move('d4', move('d5'))];

  expect(promoteMove(tree, ['d4'])).toEqual([
    move('d4', move('d5')),
    move('e4', move('e5')),
  ]);
});

it.each([
  ['a move that is already first', ['d4', 'd5']],
  ['the start position', []],
])('returns the same tree for %s', (_, line) => {
  const tree = [move('e4'), move('d4', move('d5'), move('Nf6'))];

  expect(promoteMove(tree, line)).toBe(tree);
});

it('leaves the given tree unchanged', () => {
  const tree = [move('e4'), move('d4')];

  promoteMove(tree, ['d4']);

  expect(tree).toEqual([move('e4'), move('d4')]);
});

it('throws for a move that is not in the tree', () => {
  expect(() => promoteMove([move('e4')], ['e4', 'c5'])).toThrow(
    'c5 is not in the tree',
  );
});
