import { expect, it } from 'vitest';
import { branchingPaths } from './branchingPaths';
import { move } from '../../../../../../../../tests-shared/moveNode';

it('finds nothing in a tree that never branches', () => {
  // Given a single line
  const tree = [move('e4', move('e5'))];

  // When its branching paths are found
  const found = branchingPaths(tree);

  // Then there are none
  expect(found).toEqual([]);
});

it('finds each position with 2+ moves for either side, in tree order', () => {
  // Given branches at the root, after 1.e4 and after 1.e4 e5
  const tree = [
    move('e4', move('e5', move('Nf3'), move('Bc4')), move('c5')),
    move('d4'),
  ];

  // When its branching paths are found
  const found = branchingPaths(tree);

  // Then each path ends before its alternatives
  expect(found).toEqual([[], ['e4'], ['e4', 'e5']]);
});
