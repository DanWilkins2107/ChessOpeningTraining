import { expect, it } from 'vitest';
import { move } from '../../tests-shared/moveNode';
import { keyMoveTree } from './keyMoveTree';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';

it('keys each move by the position it is played from', () => {
  // Given 1. e4 e5 with a 1. d4 sideline
  const tree = [move('e4', move('e5')), move('d4')];

  // When the tree is keyed
  const keyed = keyMoveTree(tree);

  // Then e4 and d4 share the start, and e5 is keyed after 1. e4
  expect(keyed).toEqual([
    {
      san: 'e4',
      position: START,
      children: [
        {
          san: 'e5',
          position: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -',
          children: [],
        },
      ],
    },
    { san: 'd4', position: START, children: [] },
  ]);
});

it('keys an empty tree as empty', () => {
  // Given no moves
  // When the tree is keyed
  // Then nothing comes back
  expect(keyMoveTree([])).toEqual([]);
});

it('rejects an illegal move in the tree', () => {
  // Given a tree whose reply to e4 is illegal
  const tree = [move('e4', move('e4'))];

  // When the tree is keyed
  // Then it names the move and where it was tried
  expect(() => keyMoveTree(tree)).toThrow(
    'e4 is illegal from rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -',
  );
});
