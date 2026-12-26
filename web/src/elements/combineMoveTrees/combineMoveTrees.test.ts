import { expect, it } from 'vitest';
import type { ChosenMoveTree } from '../../shared/ChosenMoveTree/ChosenMoveTree';
import { combineMoveTrees } from './combineMoveTrees';
import { chosenTree, move } from '../../tests-shared/moveNode';
import { START_FEN, BLACK_FIRST_FEN } from '../../tests-shared/startPosition';

it('merges the trees by SAN path in the order moves are first seen', () => {
  // Given two trees sharing 1. e4 and each holding other lines
  const trees = [
    chosenTree('a', [move('e4', move('e5', move('Nf3')))]),
    chosenTree('b', [move('d4'), move('e4', move('c5'))]),
  ];

  // When the trees are combined
  const [found] = combineMoveTrees(trees);

  // Then each path appears once, holding every continuation
  expect(found.white).toEqual([
    move('e4', move('e5', move('Nf3')), move('c5')),
    move('d4'),
  ]);
});

it('splits the trees into white and black', () => {
  // Given a white tree and a black tree
  const trees = [
    chosenTree('a', [move('e4')]),
    chosenTree('b', [move('e4'), move('d4')], 'black'),
  ];

  // When the trees are combined
  const found = combineMoveTrees(trees);

  // Then each side holds only its own trees' moves
  expect(found).toEqual([
    {
      startFen: START_FEN,
      white: [move('e4')],
      black: [move('e4'), move('d4')],
    },
  ]);
});

it('combines no trees into nothing', () => {
  // Given no chosen trees
  const trees: ChosenMoveTree[] = [];

  // When they are combined
  const found = combineMoveTrees(trees);

  // Then there is nothing
  expect(found).toEqual([]);
});

it('keeps trees with different starts apart, ignoring move counters', () => {
  // Given a normal tree reaching 1. e4, and two starting there at other move numbers
  const trees = [
    chosenTree('a', [move('e4', move('e5'))]),
    { ...chosenTree('b', [move('c5')]), startFen: BLACK_FIRST_FEN },
    {
      ...chosenTree('c', [move('e6')]),
      startFen: BLACK_FIRST_FEN.replace('0 1', '7 9'),
    },
  ];

  // When the trees are combined
  const found = combineMoveTrees(trees);

  // Then only the two sharing a start are merged
  expect(found).toEqual([
    { startFen: START_FEN, white: [move('e4', move('e5'))], black: [] },
    { startFen: BLACK_FIRST_FEN, white: [move('c5'), move('e6')], black: [] },
  ]);
});

it('keeps trees apart when only the side to move differs', () => {
  // Given two trees starting from the same board, one with Black to move
  const blackToMove = START_FEN.replace(' w ', ' b ');
  const trees = [
    chosenTree('a', [move('e4')]),
    { ...chosenTree('b', [move('e5')]), startFen: blackToMove },
  ];

  // When the trees are combined
  const found = combineMoveTrees(trees);

  // Then they are not merged
  expect(found).toEqual([
    { startFen: START_FEN, white: [move('e4')], black: [] },
    { startFen: blackToMove, white: [move('e5')], black: [] },
  ]);
});
