import { expect, it } from 'vitest';
import { Side } from '../../../../shared/Side/Side';
import { chosenTree, move } from '../../../../tests-shared/moveNode';
import { holdingMoveTreeId } from './holdingMoveTreeId';

const SIDED_TREES = [
  chosenTree('black', [move('e4', move('c5'))], Side.Black),
  chosenTree('caro', [move('e4', move('c6'))]),
  chosenTree('sicilian', [move('d4'), move('e4', move('c5'))]),
];

it.each([
  ['the only tree holding the path', Side.White, ['e4', 'c5'], 'sicilian'],
  ['the first tree when several hold it', Side.White, ['e4'], 'caro'],
  ["the side's own tree", Side.Black, ['e4', 'c5'], 'black'],
])('finds %s', (_, side, path, id) => {
  // Given the trees above

  // When the path's tree is looked up
  const found = holdingMoveTreeId(SIDED_TREES, side, path);

  // Then it is the expected one
  expect(found).toBe(id);
});

it.each([
  ['a path split across trees', Side.White, ['d4', 'c5']],
  ["a path only the other side's tree holds", Side.Black, ['d4']],
])('throws for %s', (_, side, path) => {
  // Given no tree of the side holds the whole path

  // When its tree is looked up
  const lookUp = () => holdingMoveTreeId(SIDED_TREES, side, path);

  // Then it throws
  expect(lookUp).toThrow(`No ${side} move tree holds ${path.join(' ')}`);
});
