import { expect, it, onTestFinished } from 'vitest';
import { PERMISSION_DENIED } from './tests-shared/pgErrorCodes';
import {
  admin,
  anonClient,
  deleteUser,
  signedInUser,
} from './tests-shared/testUsers';

const endgame = {
  name: 'King and Pawn v King',
  side: 'white',
  moves: [{ san: 'e4', children: [] }],
  start_fen: '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1',
};

async function insertReadyMadeTree(tree: typeof endgame) {
  const id = `test-${crypto.randomUUID()}`;
  const readyMadeTrees = admin.from('ready_made_move_trees');
  const { error } = await readyMadeTrees.insert({ id, ...tree });
  if (error) throw error;
  onTestFinished(async () => {
    const deleted = await readyMadeTrees.delete().eq('id', id);
    if (deleted.error) throw deleted.error;
  });
  return id;
}

async function signUpWith(metadata?: { picked_move_tree_id: string }) {
  const { data, error } = await admin.auth.admin.createUser({
    email: `test-${crypto.randomUUID()}@example.test`,
    password: crypto.randomUUID(),
    user_metadata: metadata,
  });
  if (error) throw error;
  const { id } = data.user;
  onTestFinished(() => deleteUser(id));
  return id;
}

async function moveTreesOf(id: string) {
  const { data, error } = await admin
    .from('move_trees')
    .select('folder_id, name, side, moves, start_fen')
    .eq('owner_id', id);
  if (error) throw error;
  return data;
}

async function errorsRecordedFor(id: string) {
  const { data, error } = await admin
    .from('picked_move_tree_errors')
    .select('message')
    .eq('user_id', id);
  if (error) throw error;
  return data;
}

it('adds the picked move tree at the top level on sign up', async () => {
  // Given a ready-made move tree
  const treeId = await insertReadyMadeTree(endgame);

  // When someone signs up having picked it
  const id = await signUpWith({ picked_move_tree_id: treeId });

  // Then a copy is at the top level of their move trees, with no error recorded
  expect(await moveTreesOf(id)).toEqual([{ ...endgame, folder_id: null }]);
  expect(await errorsRecordedFor(id)).toEqual([]);
});

it('still signs them up when the move tree cannot be added, and records why', async () => {
  // Given a ready-made move tree that move_trees refuses
  const treeId = await insertReadyMadeTree({ ...endgame, side: 'red' });

  // When someone signs up having picked it
  const id = await signUpWith({ picked_move_tree_id: treeId });

  // Then they have an account with no move tree, and the error is recorded
  expect(await moveTreesOf(id)).toEqual([]);
  expect(await errorsRecordedFor(id)).toEqual([
    { message: expect.stringContaining('move_trees_side_check') },
  ]);
});

it('still signs them up when no move tree has the picked ID, and records why', async () => {
  // Given an ID that names no ready-made move tree

  // When someone signs up having picked it
  const id = await signUpWith({ picked_move_tree_id: 'nonsense' });

  // Then they have an account with no move tree, and the error is recorded
  expect(await moveTreesOf(id)).toEqual([]);
  expect(await errorsRecordedFor(id)).toEqual([
    { message: 'No ready-made move tree has the ID nonsense' },
  ]);
});

it('adds nothing when they picked no move tree', async () => {
  // Given no picked move tree

  // When someone signs up
  const id = await signUpWith();

  // Then they have no move trees, and no error is recorded
  expect(await moveTreesOf(id)).toEqual([]);
  expect(await errorsRecordedFor(id)).toEqual([]);
});

it.each(['ready_made_move_trees', 'picked_move_tree_errors'])(
  'hides %s from users',
  async (table) => {
    // Given a signed-in user and a signed-out visitor
    const { client } = await signedInUser();

    // When each reads the table
    const results = await Promise.all(
      [client, anonClient()].map((reader) => reader.from(table).select()),
    );

    // Then both are refused
    expect(results.map(({ error }) => error?.code)).toEqual([
      PERMISSION_DENIED,
      PERMISSION_DENIED,
    ]);
  },
);
