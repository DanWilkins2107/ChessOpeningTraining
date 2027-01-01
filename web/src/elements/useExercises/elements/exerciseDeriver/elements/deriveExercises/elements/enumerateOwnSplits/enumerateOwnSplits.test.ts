import { expect, it } from 'vitest';
import { enumerateOwnSplits } from './enumerateOwnSplits';
import { move } from '../../../../../../../../tests-shared/moveNode';
import { buildExercise } from '../../../../../../../../shared/Exercise/Exercise.builder.test';
import {
  START_FEN,
  BLACK_FIRST_FEN,
} from '../../../../../../../../tests-shared/startPosition';

it('has no own splits for an empty tree', () => {
  // Given an empty tree

  // When its own splits are enumerated
  const found = enumerateOwnSplits('white', [], START_FEN);

  // Then there are none
  expect(found).toEqual([]);
});

it('has no own split where each position has one own move', () => {
  // Given a white tree with a single white move in each position
  const tree = [move('e4', move('e5', move('Nf3')), move('c5', move('Nf3')))];

  // When its own splits are enumerated
  const found = enumerateOwnSplits('white', tree, START_FEN);

  // Then there are none
  expect(found).toEqual([]);
});

it('makes a root own split with an empty path for 2+ white first moves', () => {
  // Given a white tree playing both 1.e4 and 1.d4
  const tree = [move('e4'), move('d4')];

  // When its own splits are enumerated
  const found = enumerateOwnSplits('white', tree, START_FEN);

  // Then the root is an own split
  expect(found).toEqual([buildExercise({ type: 'ownSplit', path: [] })]);
});

it('ends the path before the alternatives, in tree order', () => {
  // Given a white tree with 1.e4 and 1.d4, and 2.Nf3 or 2.Bc4 after 1...e5
  const tree = [move('e4', move('e5', move('Nf3'), move('Bc4'))), move('d4')];

  // When its own splits are enumerated
  const found = enumerateOwnSplits('white', tree, START_FEN);

  // Then the root comes before 1.e4 e5
  expect(found).toEqual([
    buildExercise({ type: 'ownSplit', path: [] }),
    buildExercise({ type: 'ownSplit', path: ['e4', 'e5'] }),
  ]);
});

it('ignores opponent positions with 2+ replies', () => {
  // Given a white tree where black has two replies to 1.e4
  const tree = [move('e4', move('e5'), move('c5'))];

  // When its own splits are enumerated
  const found = enumerateOwnSplits('white', tree, START_FEN);

  // Then there are none
  expect(found).toEqual([]);
});

it('makes own splits on black positions in a black tree', () => {
  // Given a black tree with two white first moves and two black replies to 1.d4
  const tree = [move('d4', move('Nf6'), move('d5')), move('e4', move('c5'))];

  // When its own splits are enumerated
  const found = enumerateOwnSplits('black', tree, START_FEN);

  // Then only 1.d4 is an own split
  expect(found).toEqual([
    buildExercise({ type: 'ownSplit', side: 'black', path: ['d4'] }),
  ]);
});

it("makes a root own split of black's first moves when black moves first", () => {
  // Given a black tree from after 1. e4, playing 1... e5 and 1... c5
  const tree = [move('e5', move('Nf3'), move('Bc4')), move('c5')];

  // When its own splits are enumerated
  const found = enumerateOwnSplits('black', tree, BLACK_FIRST_FEN);

  // Then only the root is an own split
  expect(found).toEqual([
    buildExercise({
      type: 'ownSplit',
      side: 'black',
      startFen: BLACK_FIRST_FEN,
      path: [],
    }),
  ]);
});
