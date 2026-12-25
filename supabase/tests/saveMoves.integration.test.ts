import type { SupabaseClient } from '@supabase/supabase-js';
import { expect, it } from 'vitest';
import type { MoveNode } from '../../web/src/shared/MoveNode/MoveNode';
import { move } from '../../web/src/tests-shared/moveNode';
import {
  CHECK_VIOLATION,
  CONFLICT,
  NOT_FOUND,
  PERMISSION_DENIED,
} from './tests-shared/pgErrorCodes';
import { admin, anonClient, signedInUser } from './tests-shared/testUsers';

const FIRST_MOVES = [move('e4', move('c6'))];
const OTHER_MOVES = [move('d4')];

async function ownerWithMoveTree() {
  const { client } = await signedInUser();
  const { data, error } = await client
    .from('move_trees')
    .insert({ name: 'Main line', side: 'black' })
    .select('id')
    .single();
  if (error) throw error;
  return { client, id: data.id };
}

const save = (
  client: SupabaseClient,
  id: string,
  moves: MoveNode[],
  version: number,
) => client.rpc('save_moves', { id, moves, moves_version: version });

const stored = async (id: string) =>
  (
    await admin
      .from('move_trees')
      .select('moves, moves_version')
      .eq('id', id)
      .single()
  ).data;

it('saves moves based on the stored version', async () => {
  // Given a new move tree
  const { client, id } = await ownerWithMoveTree();

  // When its owner saves twice, each from the version before
  const first = await save(client, id, FIRST_MOVES, 0);
  const second = await save(client, id, OTHER_MOVES, first.data);

  // Then each save returns the next version, and the last moves are stored
  expect(first).toMatchObject({ error: null, data: 1 });
  expect(second).toMatchObject({ error: null, data: 2 });
  expect(await stored(id)).toEqual({ moves: OTHER_MOVES, moves_version: 2 });
});

it('refuses a save based on an out-of-date version', async () => {
  // Given a move tree saved since version 0
  const { client, id } = await ownerWithMoveTree();
  await save(client, id, FIRST_MOVES, 0);

  // When its owner saves different moves from version 0
  const { error, status } = await save(client, id, OTHER_MOVES, 0);

  // Then it is refused as a conflict, and nothing is overwritten
  expect(error?.code).toBe(CONFLICT);
  expect(status).toBe(409);
  expect(await stored(id)).toEqual({ moves: FIRST_MOVES, moves_version: 1 });
});

it('accepts a repeat of the moves already stored', async () => {
  // Given a save whose response was lost
  const { client, id } = await ownerWithMoveTree();
  await save(client, id, FIRST_MOVES, 0);

  // When its owner sends the same save again
  const { data, error } = await save(client, id, FIRST_MOVES, 0);

  // Then it returns the stored version, which has not gone up
  expect(error).toBeNull();
  expect(data).toBe(1);
  expect(await stored(id)).toEqual({ moves: FIRST_MOVES, moves_version: 1 });
});

it('accepts only one of several concurrent saves', async () => {
  // Given a new move tree
  const { client, id } = await ownerWithMoveTree();

  // When different moves are saved from the same version at once
  const results = await Promise.all(
    ['a3', 'b3', 'c3', 'd3', 'e3'].map((san) =>
      save(client, id, [move(san)], 0),
    ),
  );

  // Then one is saved, and the rest are refused
  const codes = results.map(({ error }) => error?.code);
  expect(codes.filter((code) => code === undefined)).toHaveLength(1);
  expect(codes.filter((code) => code === CONFLICT)).toHaveLength(4);
  expect((await stored(id))?.moves_version).toBe(1);
});

it('keeps the version when the name or side changes', async () => {
  // Given a move tree at version 1
  const { client, id } = await ownerWithMoveTree();
  await save(client, id, FIRST_MOVES, 0);

  // When its owner renames it and switches its side
  const { error } = await client
    .from('move_trees')
    .update({ name: 'Sidelines', side: 'white' })
    .eq('id', id);

  // Then it is still at version 1
  expect(error).toBeNull();
  expect((await stored(id))?.moves_version).toBe(1);
});

it('refuses invalid moves', async () => {
  // Given a new move tree
  const { client, id } = await ownerWithMoveTree();
  const invalidMoves = [{ ...move('e4'), comment: '' }];

  // When its owner saves a move with an empty comment
  const { error } = await save(client, id, invalidMoves, 0);

  // Then it is refused, and nothing is saved
  expect(error?.code).toBe(CHECK_VIOLATION);
  expect(await stored(id)).toEqual({ moves: [], moves_version: 0 });
});

it.each([
  ['another user', async () => (await signedInUser()).client, NOT_FOUND],
  ['a signed-out visitor', async () => anonClient(), PERMISSION_DENIED],
])('refuses a save by %s', async (_, otherClient, code) => {
  // Given a move tree
  const { id } = await ownerWithMoveTree();

  // When someone else saves moves to it
  const { error } = await save(await otherClient(), id, FIRST_MOVES, 0);

  // Then it is refused, and nothing is saved
  expect(error?.code).toBe(code);
  expect(await stored(id)).toEqual({ moves: [], moves_version: 0 });
});
