import { QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { Suspense } from 'react';
import type { ReactNode } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { createQueryClient } from '../../../../../../../../elements/createQueryClient/createQueryClient';
import { authSettled } from '../../../../../../../../tests-shared/authSettled';
import { createTestUser } from '../../../../../../../../tests-shared/testUser';
import { failRequestsTo } from '../../../../../../tests-shared/failRequestsTo';
import { insertRow } from '../../../../../../tests-shared/insertRow';
import { useRepertoire } from '../../../../shared/useRepertoire/useRepertoire';
import { useMoveRepertoireItem } from './useMoveRepertoireItem';

afterEach(() => {
  vi.restoreAllMocks();
});

type Client = Awaited<
  ReturnType<Awaited<ReturnType<typeof createTestUser>>['signedInClient']>
>;

// A signed-in user with London (holding Jobava) then Caro-Kann, and Scotch at
// the top level.
async function signedInWithRepertoire() {
  const user = await createTestUser();
  const client = await user.signedInClient();
  const london = await insertRow(client, 'folders', { name: 'London' });
  const caroKann = await insertRow(client, 'folders', { name: 'Caro-Kann' });
  await insertRow(client, 'move_trees', {
    name: 'Jobava',
    side: 'white',
    folder_id: london,
  });
  const scotch = await insertRow(client, 'move_trees', {
    name: 'Scotch',
    side: 'white',
  });
  await user.signIn();
  return { client, london, caroKann, scotch };
}

async function renderMoveHarness(beforeMove: () => void) {
  const client = createQueryClient();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <Suspense>{children}</Suspense>
    </QueryClientProvider>
  );
  const { result } = renderHook(
    () => ({
      ...useMoveRepertoireItem(beforeMove),
      repertoire: useRepertoire(),
    }),
    { wrapper },
  );
  await authSettled();
  await waitFor(() => expect(result.current).not.toBeNull());
  return result;
}

const savedNames = async (
  client: Client,
  table: 'folders' | 'move_trees',
  parent: { column: 'folder_id' | 'parent_id'; id: string | null },
) => {
  const query = client.from(table).select('name').order('position');
  const { data, error } = await (parent.id === null
    ? query.is(parent.column, null)
    : query.eq(parent.column, parent.id));
  if (error) throw error;
  return data.map(({ name }) => name);
};

it('files a move tree in a folder at once, and saves it there', async () => {
  // Given Scotch at the top level and Jobava in London
  const { client, london, scotch } = await signedInWithRepertoire();
  const beforeMove = vi.fn();
  const hook = await renderMoveHarness(beforeMove);

  // When Scotch is dropped into London
  await act(() =>
    hook.current.move(
      { id: scotch, kind: 'move_tree' },
      { mode: 'into', targetId: london, parentId: london },
    ),
  );

  // Then the rows are noted, Scotch shows in London straight away, and is
  // saved after Jobava there
  expect(beforeMove).toHaveBeenCalledOnce();
  await waitFor(() =>
    expect(
      hook.current.repertoire.move_trees.find(({ id }) => id === scotch),
    ).toMatchObject({ folder_id: london }),
  );
  await waitFor(async () =>
    expect(
      await savedNames(client, 'move_trees', {
        column: 'folder_id',
        id: london,
      }),
    ).toEqual(['Jobava', 'Scotch']),
  );
  expect(hook.current.error).toBeUndefined();
});

it('reorders folders and saves the new order', async () => {
  // Given London then Caro-Kann
  const { client, london, caroKann } = await signedInWithRepertoire();
  const hook = await renderMoveHarness(vi.fn());

  // When Caro-Kann is dropped before London
  await act(() =>
    hook.current.move(
      { id: caroKann, kind: 'folder' },
      { mode: 'before', targetId: london, parentId: null },
    ),
  );

  // Then Caro-Kann is saved first
  await waitFor(async () =>
    expect(
      await savedNames(client, 'folders', { column: 'parent_id', id: null }),
    ).toEqual(['Caro-Kann', 'London']),
  );
});

it('puts the order back and says so when the save fails', async () => {
  // Given a repertoire whose move saves fail
  const { london, caroKann } = await signedInWithRepertoire();
  const hook = await renderMoveHarness(vi.fn());
  failRequestsTo('/rest/v1/rpc/move_folder');

  // When Caro-Kann is dropped before London
  await act(() =>
    hook.current.move(
      { id: caroKann, kind: 'folder' },
      { mode: 'before', targetId: london, parentId: null },
    ),
  );

  // Then the error shows and London is back first
  await waitFor(() =>
    expect(hook.current.error).toBe("Couldn't save the new order, try again"),
  );
  expect(hook.current.repertoire.folders.map(({ name }) => name)).toEqual([
    'London',
    'Caro-Kann',
  ]);
});

it('drops the moves queued behind one that fails, and says so', async () => {
  // Given a repertoire whose folder moves fail, but not its move tree moves
  const { client, london, caroKann, scotch } = await signedInWithRepertoire();
  const hook = await renderMoveHarness(vi.fn());
  failRequestsTo('/rest/v1/rpc/move_folder');
  const dropScotchIntoLondon = () =>
    hook.current.move(
      { id: scotch, kind: 'move_tree' },
      { mode: 'into', targetId: london, parentId: london },
    );

  // When Caro-Kann is dropped before London, and Scotch into London before
  // that has saved
  await act(() =>
    Promise.all([
      hook.current.move(
        { id: caroKann, kind: 'folder' },
        { mode: 'before', targetId: london, parentId: null },
      ),
      dropScotchIntoLondon(),
    ]),
  );

  // Then the error shows, both are back where they were, and Scotch's move
  // was never saved
  await waitFor(() =>
    expect(hook.current.error).toBe("Couldn't save the new order, try again"),
  );
  expect(hook.current.repertoire.folders.map(({ name }) => name)).toEqual([
    'London',
    'Caro-Kann',
  ]);
  expect(
    hook.current.repertoire.move_trees.find(({ id }) => id === scotch),
  ).toMatchObject({ folder_id: null });
  expect(
    await savedNames(client, 'move_trees', { column: 'folder_id', id: london }),
  ).toEqual(['Jobava']);

  // When Scotch is dropped into London again
  await act(dropScotchIntoLondon);

  // Then it saves, and the error goes
  await waitFor(async () =>
    expect(
      await savedNames(client, 'move_trees', {
        column: 'folder_id',
        id: london,
      }),
    ).toEqual(['Jobava', 'Scotch']),
  );
  await waitFor(() => expect(hook.current.error).toBeUndefined());
});

it('does nothing when the drop changes nothing', async () => {
  // Given Jobava alone in London
  const { london } = await signedInWithRepertoire();
  const beforeMove = vi.fn();
  const hook = await renderMoveHarness(beforeMove);
  const jobava = hook.current.repertoire.move_trees.find(
    ({ name }) => name === 'Jobava',
  );

  // When Jobava is dropped into London
  await act(() =>
    hook.current.move(
      { id: String(jobava?.id), kind: 'move_tree' },
      { mode: 'into', targetId: london, parentId: london },
    ),
  );

  // Then the rows are not noted, as nothing will move
  expect(beforeMove).not.toHaveBeenCalled();
});

it('saves moves made in quick succession in the order they were made', async () => {
  // Given Jobava in London, empty Caro-Kann, and Scotch at the top level
  const { client, london, caroKann, scotch } = await signedInWithRepertoire();
  const hook = await renderMoveHarness(vi.fn());

  // When Scotch is dropped into London, then straight on into Caro-Kann
  await act(() =>
    hook.current.move(
      { id: scotch, kind: 'move_tree' },
      { mode: 'into', targetId: london, parentId: london },
    ),
  );
  await act(() =>
    hook.current.move(
      { id: scotch, kind: 'move_tree' },
      { mode: 'into', targetId: caroKann, parentId: caroKann },
    ),
  );

  // Then it ends up in Caro-Kann
  await waitFor(async () =>
    expect(
      await savedNames(client, 'move_trees', {
        column: 'folder_id',
        id: caroKann,
      }),
    ).toEqual(['Scotch']),
  );
  expect(
    await savedNames(client, 'move_trees', { column: 'folder_id', id: london }),
  ).toEqual(['Jobava']);
});
