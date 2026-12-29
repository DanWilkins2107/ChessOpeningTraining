import type { SupabaseClient } from '@supabase/supabase-js';
import { expect, it } from 'vitest';
import {
  CHECK_VIOLATION,
  PERMISSION_DENIED,
} from './tests-shared/pgErrorCodes';
import { admin, anonClient, signedInUser } from './tests-shared/testUsers';

const tree = {
  name: 'King and Pawn v King',
  side: 'white',
  moves: [{ san: 'e4', children: [] }],
  start_fen: '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1',
};

const addPickedMoveTree = (client: SupabaseClient, args = tree) =>
  client.rpc('add_picked_move_tree', args);

async function userWithPick() {
  const user = await signedInUser();
  const { error } = await admin.auth.admin.updateUserById(user.id, {
    user_metadata: { picked_move_tree_id: 'king_and_pawn', theme: 'dark' },
  });
  if (error) throw error;
  return user;
}

async function savedMetadata(id: string) {
  const { data, error } = await admin.auth.admin.getUserById(id);
  if (error) throw error;
  return data.user.user_metadata;
}

async function ownMoveTrees(client: SupabaseClient) {
  const { data, error } = await client
    .from('move_trees')
    .select('id, folder_id, name, side, moves, start_fen');
  if (error) throw error;
  return data;
}

async function expectNothingAdded(
  client: SupabaseClient,
  { data, error }: Awaited<ReturnType<typeof addPickedMoveTree>>,
) {
  expect(error).toBeNull();
  expect(data).toBeNull();
  expect(await ownMoveTrees(client)).toEqual([]);
}

it('adds the move tree at the top level and returns its ID', async () => {
  // Given a user with a pick
  const { client } = await userWithPick();

  // When their picked move tree is added
  const { data, error } = await addPickedMoveTree(client);

  // Then it is at the top level, with the ID returned
  expect(error).toBeNull();
  expect(await ownMoveTrees(client)).toEqual([
    { ...tree, id: data, folder_id: null },
  ]);
});

it("clears only the caller's pick", async () => {
  // Given two users with a pick
  const other = await userWithPick();
  const { id, client } = await userWithPick();

  // When one adds their picked move tree
  const { error } = await addPickedMoveTree(client);

  // Then only their pick is cleared, and the rest of their metadata is kept
  expect(error).toBeNull();
  const metadata = await savedMetadata(id);
  expect(metadata).not.toHaveProperty('picked_move_tree_id');
  expect(metadata).toHaveProperty('theme', 'dark');
  expect(await savedMetadata(other.id)).toHaveProperty(
    'picked_move_tree_id',
    'king_and_pawn',
  );
});

it('adds one move tree when two devices ask together', async () => {
  // Given a user with a pick
  const { client } = await userWithPick();

  // When two devices add it at the same moment
  const results = await Promise.all([
    addPickedMoveTree(client),
    addPickedMoveTree(client),
  ]);

  // Then one adds it, and the other adds nothing
  expect(results.map(({ error }) => error)).toEqual([null, null]);
  expect(results.filter(({ data }) => data === null)).toHaveLength(1);
  expect(await ownMoveTrees(client)).toHaveLength(1);
});

it('does not bring back a deleted move tree', async () => {
  // Given a user who deleted the move tree they were given
  const { client } = await userWithPick();
  const added = await addPickedMoveTree(client);
  expect(added.error).toBeNull();
  const deleted = await client.from('move_trees').delete().eq('id', added.data);
  expect(deleted.error).toBeNull();

  // When it is asked for again
  const result = await addPickedMoveTree(client);

  // Then nothing is added
  await expectNothingAdded(client, result);
});

it('adds nothing for a user with no pick', async () => {
  // Given a user who picked no move tree
  const { client } = await signedInUser();

  // When one is asked for
  const result = await addPickedMoveTree(client);

  // Then nothing is added
  await expectNothingAdded(client, result);
});

it('keeps the pick when the move tree cannot be added', async () => {
  // Given a user with a pick
  const { id, client } = await userWithPick();

  // When adding it fails
  const { error } = await addPickedMoveTree(client, { ...tree, side: 'red' });

  // Then the pick is kept
  expect(error?.code).toBe(CHECK_VIOLATION);
  expect(await savedMetadata(id)).toHaveProperty(
    'picked_move_tree_id',
    'king_and_pawn',
  );
});

it('refuses a signed-out visitor', async () => {
  // Given a signed-out visitor

  // When they ask for a picked move tree
  const { error } = await addPickedMoveTree(anonClient());

  // Then it is refused
  expect(error?.code).toBe(PERMISSION_DENIED);
});
