import { expect, it } from 'vitest';
import {
  ENDGAMES,
  OPENINGS,
} from '../readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { readyMadeMoveTree } from './readyMadeMoveTree';

it.each([...OPENINGS, ...ENDGAMES])('finds $name by its ID', (tree) => {
  expect(readyMadeMoveTree(tree.id)).toBe(tree);
});

it.each([undefined, null, '', 'nonsense'])('finds no tree for %j', (id) => {
  expect(readyMadeMoveTree(id)).toBeUndefined();
});
