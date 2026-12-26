import { expect, it } from 'vitest';
import { z } from '../../z';
import { movesSchema } from './movesSchema';
import type { MoveNode } from '../MoveNode/MoveNode';
import { leaves, move } from '../../tests-shared/moveNode';

const line = (plies: number) =>
  Array.from({ length: plies }).reduce<MoveNode[]>(
    (children) => [move('e4', ...children)],
    [],
  );

// The empty tree is not first: zod reads the recursive children schema once, on
// the first parse, and Stryker only credits that first test with covering it.
it.each([
  ['a tree with sidelines', [move('e4', move('c6', move('d4'), move('Nc3')))]],
  ['a 600-ply line', line(600)],
  ['1000 lines at one ply', leaves(1000)],
  [
    '1000 lines ending at different plies',
    [...leaves(600), move('d4', ...leaves(400))],
  ],
  ['a comment', [{ ...move('e4'), comment: 'Best by test' }]],
  [
    'a comment deep in a sideline',
    [move('e4', move('c6', { ...move('d4'), comment: 'Advance' }))],
  ],
  ['a one-character comment', [{ ...move('e4'), comment: '!' }]],
  ['a 1000-character comment', [{ ...move('e4'), comment: 'a'.repeat(1000) }]],
  [
    // Each emoji is one character but two UTF-16 units, as the database counts.
    'a 1000-character comment of emoji',
    [{ ...move('e4'), comment: '\u{1F600}'.repeat(1000) }],
  ],
  ['an empty tree', []],
])('loads stored moves with %s', (_, stored) => {
  // Given a stored tree the database accepts

  // When it is loaded
  const loaded = movesSchema.parse(stored);

  // Then it comes back unchanged
  expect(loaded).toEqual(stored);
});

it.each([
  ['a tree that is not an array', {}],
  ['a move that is not an object', ['e4']],
  ['a null move', [null]],
  ['a move without a san', [{ children: [] }]],
  ['a move whose san is not a string', [{ san: 4, children: [] }]],
  ['a move without children', [{ san: 'e4' }]],
  ['a move whose children are not an array', [{ san: 'e4', children: {} }]],
  ['a move with an extra key', [{ ...move('e4'), note: 'Best by test' }]],
  ['an empty comment', [{ ...move('e4'), comment: '' }]],
  ['a 1001-character comment', [{ ...move('e4'), comment: 'a'.repeat(1001) }]],
  [
    'a 1001-character comment of emoji',
    [{ ...move('e4'), comment: '\u{1F600}'.repeat(1001) }],
  ],
  ['a comment that is not a string', [{ ...move('e4'), comment: 4 }]],
  [
    'an invalid comment deep in a sideline',
    [move('e4', move('c6', { ...move('d4'), comment: '' }))],
  ],
  ['a confidence', [{ ...move('e4'), confidence: 3 }]],
  [
    'a confidence deep in a sideline',
    [move('e4', move('c6', { ...move('d4'), confidence: 3 }))],
  ],
  [
    'an invalid move deep in a sideline',
    // as-reason: the move deliberately lacks the children MoveNode requires,
    // to prove a malformed move deep in the tree is refused.
    [move('e4', move('c6', { san: 'd4' } as MoveNode))],
  ],
])('refuses to load stored moves with %s', (_, stored) => {
  // Given a stored tree with the wrong shape

  // When it is loaded, then the load fails
  expect(() => movesSchema.parse(stored)).toThrow(z.ZodError);
});

it.each([
  ['a 601-ply line', line(601), 'A line can be at most 600 plies'],
  ['1001 lines at one ply', leaves(1001), 'Moves can have at most 1000 lines'],
  [
    '1001 lines ending at different plies',
    [...leaves(600), move('d4', ...leaves(401))],
    'Moves can have at most 1000 lines',
  ],
  [
    'a comment over 1000 characters',
    [{ ...move('e4'), comment: 'a'.repeat(1001) }],
    'A move comment must be 1 to 1000 characters',
  ],
])('refuses to load stored moves with %s', (_, stored, message) => {
  // Given a stored tree over a cap

  // When it is loaded, then the load fails naming the cap
  expect(() => movesSchema.parse(stored)).toThrow(message);
});
