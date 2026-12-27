import { expect, it } from 'vitest';
import {
  ENDGAMES,
  OPENINGS,
} from '../readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { pickedMoveTree } from './pickedMoveTree';

const pickedAt = (search: string) =>
  pickedMoveTree(new URLSearchParams(search));

it.each([...OPENINGS, ...ENDGAMES])('finds $name by its ID', (tree) => {
  expect(pickedAt(`tree=${tree.id}`)).toBe(tree);
});

it.each(['', 'tree=', 'tree=nonsense'])('finds no tree in "%s"', (search) => {
  expect(pickedAt(search)).toBeUndefined();
});
