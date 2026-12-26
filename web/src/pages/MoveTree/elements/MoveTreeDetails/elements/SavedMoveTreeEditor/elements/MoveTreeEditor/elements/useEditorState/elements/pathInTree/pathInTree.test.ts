import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../tests-shared/moveNode';
import { pathInTree } from './pathInTree';

const BRANCHING_TREE = [
  move('e4', move('e5'), move('c5', move('Nf3'))),
  move('d4'),
];

it.each([
  ['a path still in the tree', ['e4', 'c5', 'Nf3'], ['e4', 'c5', 'Nf3']],
  ['a path whose end has gone', ['e4', 'c5', 'Nc3', 'Nc6'], ['e4', 'c5']],
  ['a path whose start has gone', ['c4', 'e5'], []],
  ['the start position', [], []],
])('keeps what it can of %s', (_case, path, kept) => {
  expect(pathInTree(BRANCHING_TREE, path)).toEqual(kept);
});
