import { expect, it } from 'vitest';
import { enumerateSplits } from './enumerateSplits';
import { move } from '../../../../../../../../tests-shared/moveNode';
import { buildExercise } from '../../../../../../../../shared/Exercise/Exercise.builder.test';
import {
  START_FEN,
  BLACK_FIRST_FEN,
} from '../../../../../../../../tests-shared/startPosition';

it('has no splits for an empty tree', () => {
  // Given an empty tree

  // When its splits are enumerated
  const found = enumerateSplits('white', [], START_FEN);

  // Then there are none
  expect(found).toEqual([]);
});

it('has no split where an own move has only one reply', () => {
  // Given a white tree with a single reply to each white move
  const tree = [move('e4', move('e5', move('Nf3', move('Nc6'))))];

  // When its splits are enumerated
  const found = enumerateSplits('white', tree, START_FEN);

  // Then there are none
  expect(found).toEqual([]);
});

it('makes a split ending on each white move with 2+ replies, in tree order', () => {
  // Given a white tree branching after 1.e4 and after 2.Nf3
  const tree = [
    move('e4', move('e5', move('Nf3', move('Nc6'), move('d6'))), move('c5')),
  ];

  // When its splits are enumerated
  const found = enumerateSplits('white', tree, START_FEN);

  // Then 1.e4 comes before 2.Nf3
  expect(found).toEqual([
    buildExercise({ type: 'split', path: ['e4'] }),
    buildExercise({ type: 'split', path: ['e4', 'e5', 'Nf3'] }),
  ]);
});

it('ignores opponent moves with 2+ replies', () => {
  // Given a white tree where black's 1...e5 has two white replies
  const tree = [move('e4', move('e5', move('Nf3'), move('Bc4')))];

  // When its splits are enumerated
  const found = enumerateSplits('white', tree, START_FEN);

  // Then those are white's own alternatives, not a split
  expect(found).toEqual([]);
});

it('makes splits on black moves in a black tree', () => {
  // Given a black tree where 1...Nf6 meets two white replies, and white's
  // first moves are the opponent's
  const tree = [move('d4', move('Nf6', move('c4'), move('Nf3'))), move('e4')];

  // When its splits are enumerated
  const found = enumerateSplits('black', tree, START_FEN);

  // Then 1...Nf6 is the only split
  expect(found).toEqual([
    buildExercise({ type: 'split', side: 'black', path: ['d4', 'Nf6'] }),
  ]);
});

it('makes splits on sibling white moves', () => {
  // Given a white tree branching after both 1.e4 and 1.d4
  const tree = [
    move('e4', move('e5'), move('c5')),
    move('d4', move('d5'), move('Nf6')),
  ];

  // When its splits are enumerated
  const found = enumerateSplits('white', tree, START_FEN);

  // Then each first move is a split
  expect(found).toEqual([
    buildExercise({ type: 'split', path: ['e4'] }),
    buildExercise({ type: 'split', path: ['d4'] }),
  ]);
});

it("makes a root split of the opponent's first moves from a custom start", () => {
  // Given a white tree from after 1. e4, met by 1... e5 and 1... c5
  const tree = [move('e5', move('Nf3'), move('Bc4')), move('c5')];

  // When its splits are enumerated
  const found = enumerateSplits('white', tree, BLACK_FIRST_FEN);

  // Then only the root is a split
  expect(found).toEqual([
    buildExercise({ type: 'split', startFen: BLACK_FIRST_FEN, path: [] }),
  ]);
});
