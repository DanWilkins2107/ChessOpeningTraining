import { expect, it } from 'vitest';
import type { ChosenMoveTree } from '../../shared/ChosenMoveTree/ChosenMoveTree';
import { combineMoveTrees } from './combineMoveTrees';
import { chosenTree, move } from '../../tests-shared/moveNode';

it('merges the trees by SAN path in the order moves are first seen', () => {
  // Given two trees sharing 1. e4 and each holding other lines
  const trees = [
    chosenTree('a', [move('e4', move('e5', move('Nf3')))]),
    chosenTree('b', [move('d4'), move('e4', move('c5'))]),
  ];

  // When the trees are combined
  const found = combineMoveTrees(trees).white;

  // Then each path appears once, holding every continuation
  expect(found).toEqual([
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
  expect(found).toEqual({
    white: [move('e4')],
    black: [move('e4'), move('d4')],
  });
});

it('combines no trees into no moves for either side', () => {
  // Given no chosen trees
  const trees: ChosenMoveTree[] = [];

  // When they are combined
  const found = combineMoveTrees(trees);

  // Then both sides have no moves
  expect(found).toEqual({ white: [], black: [] });
});
