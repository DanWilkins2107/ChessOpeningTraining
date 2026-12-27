import type { PostgrestError } from '@supabase/supabase-js';
import { onlineManager, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { Suspense } from 'react';
import type { ReactNode } from 'react';
import { afterEach, expect, it } from 'vitest';
import { createQueryClient } from '../../../../../../../../elements/createQueryClient/createQueryClient';
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode';
import type { SavedMoves } from '../../shared/SavedMoves/SavedMoves';
import { MOVES_QUERY_KEY } from '../../shared/useMoves/useMoves.constants';
import { isMovesCapError } from '../../../../../../../../elements/isMovesCapError/isMovesCapError';
import { CONFLICT } from '../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';
import { leaves, move } from '../../../../../../../../tests-shared/moveNode';
import { createTestUser } from '../../../../../../../../tests-shared/testUser';
import { useSaveMoves } from './useSaveMoves';

afterEach(() => {
  onlineManager.setOnline(true);
});

async function saverWithTree() {
  const saver = await createTestUser();
  const client = await saver.signedInClient();
  const { data, error } = await client
    .from('move_trees')
    .insert({ name: 'Caro-Kann', side: 'black' })
    .select('id')
    .single();
  if (error) throw error;
  return { saver, moveTreeId: data.id };
}

async function renderSaveMovesTestingHarness(moveTreeId: string) {
  const client = createQueryClient();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <Suspense>{children}</Suspense>
    </QueryClientProvider>
  );
  const { result } = renderHook(() => useSaveMoves(moveTreeId), { wrapper });
  await waitFor(() => expect(result.current).toBeTypeOf('function'));
  return { save: result.current, client };
}

type Save = (edited: SavedMoves) => Promise<number>;

async function failedSave(save: Save, moves: MoveNode[]) {
  let failure: PostgrestError | undefined;
  await act(() =>
    save({ moves, version: 0 }).then(
      () => {},
      (error: PostgrestError) => {
        failure = error;
      },
    ),
  );
  return failure!;
}

type SavedTree = Awaited<ReturnType<typeof saverWithTree>>;

const savedMovesQuery = (
  client: ReturnType<typeof createQueryClient>,
  { saver, moveTreeId }: SavedTree,
) => client.getQueryData([MOVES_QUERY_KEY, saver.user.id, moveTreeId]);

async function storedTree({ saver, moveTreeId }: SavedTree) {
  const client = await saver.signedInClient();
  const { data, error } = await client
    .from('move_trees')
    .select('name, side, moves')
    .eq('id', moveTreeId)
    .single();
  if (error) throw error;
  return data;
}

it('stores the moves as given and leaves the rest of the tree alone', async () => {
  // Given a signed-in tree owner
  const tree = await saverWithTree();
  await tree.saver.signIn();
  const { save } = await renderSaveMovesTestingHarness(tree.moveTreeId);
  const moves = [move('e4', move('c6', move('d4'), move('Nc3')))];

  // When they save moves
  await act(() => save({ moves, version: 0 }));

  // Then the tree holds exactly those moves, with its name and side unchanged
  expect(await storedTree(tree)).toEqual({
    name: 'Caro-Kann',
    side: 'black',
    moves,
  });
});

it('returns the version the next save goes on', async () => {
  // Given a signed-in tree owner
  const tree = await saverWithTree();
  await tree.saver.signIn();
  const { save } = await renderSaveMovesTestingHarness(tree.moveTreeId);

  // When they save moves, then newer ones on the version that returned
  const version = await act(() => save({ moves: [move('d4')], version: 0 }));
  await act(() => save({ moves: [move('c4')], version }));

  // Then the newer moves are stored
  expect(await storedTree(tree)).toMatchObject({ moves: [move('c4')] });
});

it('fails as a conflict on an out-of-date version, overwriting nothing', async () => {
  // Given a tree saved since version 0
  const tree = await saverWithTree();
  await tree.saver.signIn();
  const { save } = await renderSaveMovesTestingHarness(tree.moveTreeId);
  await act(() => save({ moves: [move('d4')], version: 0 }));

  // When other moves are saved from version 0
  const failure = await failedSave(save, [move('c4')]);

  // Then it fails as a conflict and the first moves are still stored
  expect(failure.code).toBe(CONFLICT);
  expect(await storedTree(tree)).toMatchObject({ moves: [move('d4')] });
});

it('puts the saved moves and their version in the moves query', async () => {
  // Given a signed-in tree owner
  const tree = await saverWithTree();
  await tree.saver.signIn();
  const { save, client } = await renderSaveMovesTestingHarness(tree.moveTreeId);
  const moves = [move('c4', move('e5'))];

  // When they save moves
  await act(() => save({ moves, version: 0 }));

  // Then the moves query for the owner's tree holds them
  expect(savedMovesQuery(client, tree)).toEqual({ moves, version: 1 });
});

it('fails as a cap error with the database message over a cap', async () => {
  // Given a signed-in tree owner
  const tree = await saverWithTree();
  await tree.saver.signIn();
  const { save, client } = await renderSaveMovesTestingHarness(tree.moveTreeId);

  // When they save more than 1000 lines
  const failure = await failedSave(save, leaves(1001));

  // Then it fails as a cap error naming the cap, and the query is untouched
  expect(isMovesCapError(failure)).toBe(true);
  expect(failure.message).toBe('Moves can have at most 1000 lines');
  expect(savedMovesQuery(client, tree)).toBeUndefined();
});

it("fails, but not as a cap error, on someone else's tree", async () => {
  // Given a signed-in user who does not own the tree
  const tree = await saverWithTree();
  const bystander = await createTestUser();
  await bystander.signIn();
  const { save } = await renderSaveMovesTestingHarness(tree.moveTreeId);
  const before = await storedTree(tree);

  // When they save moves to it
  const failure = await failedSave(save, [move('f4')]);

  // Then it fails as another error and the tree is unchanged
  expect(isMovesCapError(failure)).toBe(false);
  expect(await storedTree(tree)).toEqual(before);
});

it('sends a save straight away while the browser says it is offline', async () => {
  // Given a signed-in tree owner whose browser says it is offline
  const tree = await saverWithTree();
  await tree.saver.signIn();
  const { save } = await renderSaveMovesTestingHarness(tree.moveTreeId);
  onlineManager.setOnline(false);

  // When they save moves
  const version = await act(() => save({ moves: [move('d4')], version: 0 }));

  // Then it doesn't wait to be online, so a save that can't be sent fails
  expect(version).toBe(1);
});
