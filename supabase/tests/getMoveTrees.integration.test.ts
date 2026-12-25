import { expect, it } from 'vitest';
import { admin, anonClient, signedInUser } from './tests-shared/testUsers';
import { PERMISSION_DENIED } from './tests-shared/pgErrorCodes';

const E4 = [{ san: 'e4', children: [] }];
const D4 = [{ san: 'd4', children: [] }];

async function addTrees(ownerId: string) {
  const { data, error } = await admin
    .from('move_trees')
    .insert([
      { owner_id: ownerId, name: 'Italian', side: 'white', moves: E4 },
      { owner_id: ownerId, name: 'French', side: 'black', moves: E4 },
      { owner_id: ownerId, name: 'London', side: 'white', moves: D4 },
    ])
    .select('id, side, moves');
  if (error) throw error;
  return data;
}

async function userWithTrees() {
  const { id, client } = await signedInUser();
  return { client, trees: await addTrees(id) };
}

const byId = <Row extends { id: string }>(rows: Row[]) =>
  [...rows].sort((a, b) => a.id.localeCompare(b.id));

it('returns only the chosen trees, with their side and moves', async () => {
  // Given a user with three trees
  const { client, trees } = await userWithTrees();
  const chosen = trees.slice(0, 2);

  // When they get two of them
  const { data, error } = await client.rpc('get_move_trees', {
    ids: chosen.map(({ id }) => id),
  });

  // Then only those two come back, with no other columns
  expect(error).toBeNull();
  expect(byId(data)).toEqual(byId(chosen));
});

it.each([
  ['left out', undefined],
  ['null', { ids: null }],
  ['empty', { ids: [] }],
])('returns every tree when the ids are %s', async (_, args) => {
  // Given a user with three trees
  const { client, trees } = await userWithTrees();

  // When they get their trees without choosing any
  const { data, error } = await client.rpc('get_move_trees', args);

  // Then all three come back
  expect(error).toBeNull();
  expect(byId(data)).toEqual(byId(trees));
});

it('leaves out unknown and deleted trees', async () => {
  // Given a user who deleted one of their three trees
  const { client, trees } = await userWithTrees();
  const [kept, deleted] = trees;
  const { error: deleteError } = await client
    .from('move_trees')
    .delete()
    .eq('id', deleted.id);
  if (deleteError) throw deleteError;

  // When they choose a kept tree, the deleted one and one that never existed
  const { data, error } = await client.rpc('get_move_trees', {
    ids: [kept.id, deleted.id, crypto.randomUUID()],
  });

  // Then only the kept tree comes back
  expect(error).toBeNull();
  expect(data).toEqual([kept]);
});

it("returns nothing when every chosen tree is another user's", async () => {
  // Given two users with trees
  const other = await userWithTrees();
  const { client } = await userWithTrees();

  // When one chooses only the other's trees
  const { data, error } = await client.rpc('get_move_trees', {
    ids: other.trees.map(({ id }) => id),
  });

  // Then nothing comes back, not even their own trees
  expect(error).toBeNull();
  expect(data).toEqual([]);
});

it("leaves out other users' trees when none are chosen", async () => {
  // Given another user with trees, and a user with none
  await userWithTrees();
  const { client } = await signedInUser();

  // When the user with none gets their trees
  const { data, error } = await client.rpc('get_move_trees');

  // Then nothing comes back
  expect(error).toBeNull();
  expect(data).toEqual([]);
});

it('accepts hundreds of ids', async () => {
  // Given a user with three trees
  const { client, trees } = await userWithTrees();
  const unknownIds = Array.from({ length: 497 }, () => crypto.randomUUID());

  // When they choose as many trees as a user can have
  const { data, error } = await client.rpc('get_move_trees', {
    ids: [...unknownIds, ...trees.map(({ id }) => id)],
  });

  // Then their trees come back
  expect(error).toBeNull();
  expect(byId(data)).toEqual(byId(trees));
});

it('refuses a signed-out visitor', async () => {
  // Given a signed-out visitor

  // When they get move trees
  const { error } = await anonClient().rpc('get_move_trees');

  // Then it is refused
  expect(error?.code).toBe(PERMISSION_DENIED);
});
