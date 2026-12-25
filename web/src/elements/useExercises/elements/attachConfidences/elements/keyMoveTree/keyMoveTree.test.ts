import { expect, it } from 'vitest';
import {
  START_KEY,
  START_FEN,
  BLACK_FIRST_FEN,
} from '../../../../../../tests-shared/startPosition';
import { move } from '../../../../../../tests-shared/moveNode';
import { keyMoveTree } from './keyMoveTree';

it('keys each move by the position it is played from', () => {
  // Given 1. e4 e5 with a 1. d4 sideline
  const tree = [move('e4', move('e5')), move('d4')];

  // When the tree is keyed
  const keyed = keyMoveTree(tree, START_FEN);

  // Then e4 and d4 share the start, and e5 is keyed after 1. e4
  expect(keyed).toEqual([
    {
      san: 'e4',
      position: START_KEY,
      children: [
        {
          san: 'e5',
          position: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -',
          children: [],
        },
      ],
    },
    { san: 'd4', position: START_KEY, children: [] },
  ]);
});

it('takes each move back before trying its sibling', () => {
  // Given two first moves with no replies
  const tree = [move('e4'), move('d4')];

  // When the tree is keyed
  const keyed = keyMoveTree(tree, START_FEN);

  // Then both are played from the start
  expect(keyed).toEqual([
    { san: 'e4', position: START_KEY, children: [] },
    { san: 'd4', position: START_KEY, children: [] },
  ]);
});

it('keys an empty tree as empty', () => {
  // Given no moves
  // When the tree is keyed
  // Then nothing comes back
  expect(keyMoveTree([], START_FEN)).toEqual([]);
});

it('rejects an illegal move in the tree', () => {
  // Given a tree whose reply to e4 is illegal
  const tree = [move('e4', move('e4'))];

  // When the tree is keyed
  // Then it names the move and where it was tried
  expect(() => keyMoveTree(tree, START_FEN)).toThrow(
    'e4 is illegal from rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -',
  );
});

it('keys the first moves by a custom start', () => {
  // Given 1... e5 from after 1. e4

  // When the tree is keyed
  const [keyed] = keyMoveTree([move('e5')], BLACK_FIRST_FEN);

  // Then it is played from there
  expect(keyed.position).toBe(
    'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -',
  );
});
