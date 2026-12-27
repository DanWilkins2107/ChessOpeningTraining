import { expect, it } from 'vitest';
import { Side } from '../../../../../../../../shared/Side/Side';
import {
  chosenTree,
  move,
} from '../../../../../../../../tests-shared/moveNode';
import { holdingMoveTreeId } from './holdingMoveTreeId';
import {
  START_FEN,
  BLACK_FIRST_FEN,
} from '../../../../../../../../tests-shared/startPosition';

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
  const found = holdingMoveTreeId(SIDED_TREES, {
    side,
    startFen: START_FEN,
    path,
  });

  // Then it is the expected one
  expect(found).toBe(id);
});

it.each([
  ['a path split across trees', Side.White, ['d4', 'c5']],
  ["a path only the other side's tree holds", Side.Black, ['d4']],
])('throws for %s', (_, side, path) => {
  // Given no tree of the side holds the whole path

  // When its tree is looked up
  const lookUp = () =>
    holdingMoveTreeId(SIDED_TREES, { side, startFen: START_FEN, path });

  // Then it throws
  expect(lookUp).toThrow(`No ${side} move tree holds ${path.join(' ')}`);
});

it('finds the tree with the same start, ignoring move counters', () => {
  // Given 1... c5 held from the normal start by one tree and after 1. e4 by another
  const trees = [
    chosenTree('normal', [move('c5')]),
    {
      ...chosenTree('custom', [move('c5')]),
      startFen: BLACK_FIRST_FEN.replace('0 1', '3 12'),
    },
  ];

  // When 1... c5 from after 1. e4 is looked up
  const found = holdingMoveTreeId(trees, {
    side: Side.White,
    startFen: BLACK_FIRST_FEN,
    path: ['c5'],
  });

  // Then it is the tree that starts there
  expect(found).toBe('custom');
});
