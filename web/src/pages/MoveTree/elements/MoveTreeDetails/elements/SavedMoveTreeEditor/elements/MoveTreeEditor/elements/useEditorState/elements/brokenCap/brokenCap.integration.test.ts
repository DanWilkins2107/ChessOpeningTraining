import { expect, it } from 'vitest';
import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';
import { MAX_MOVES_BYTES } from '../../../../../../../../../../../../shared/movesCaps/movesCaps.constants';
import { CHECK_VIOLATION } from '../../../../../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';
import {
  leaves,
  move,
} from '../../../../../../../../../../../../tests-shared/moveNode';
import { createTestUser } from '../../../../../../../../../../../../tests-shared/testUser';
import { brokenCap } from './brokenCap';
import { storedBytes } from './elements/storedBytes/storedBytes';

// Starts with the text most likely to be measured differently.
const treeOfBytes = (bytes: number): MoveNode[] => {
  const start = [
    { ...move('e4', move('e5'), move('c5')), comment: 'a, b: "c" \\ é😀\n' },
  ];
  const padding = bytes - storedBytes([...start, move('')]);
  return [...start, move('a'.repeat(padding))];
};

it.each([
  ['1000 lines', leaves(1000), undefined],
  ['1001 lines', leaves(1001), CHECK_VIOLATION],
  ['512 KB', treeOfBytes(MAX_MOVES_BYTES), undefined],
  ['a byte over 512 KB', treeOfBytes(MAX_MOVES_BYTES + 1), CHECK_VIOLATION],
])('agrees with the database on %s', async (_, moves, code) => {
  // Given a signed-in user
  const user = await createTestUser();
  const client = await user.signedInClient();

  // When they store the moves
  const { error } = await client
    .from('move_trees')
    .insert({ name: 'Caro-Kann', side: 'black', moves });

  // Then the database refuses them exactly when the editor would
  expect(error?.code).toBe(code);
  expect(brokenCap(moves) !== undefined).toBe(code !== undefined);
});
