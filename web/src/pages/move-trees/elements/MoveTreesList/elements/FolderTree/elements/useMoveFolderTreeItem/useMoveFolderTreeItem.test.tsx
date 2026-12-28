import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { Suspense } from 'react';
import type { ReactNode } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { QUERY_CLIENT_DEFAULT_OPTIONS } from '../../../../../../../../elements/createQueryClient/createQueryClient.constants';
import { authUserQuery } from '../../../../../../../../shared/authUserQuery/authUserQuery';
import { buildMoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder.builder.test';
import { buildUser } from '../../../../../../../../tests-shared/buildUser';
import { neverSettles } from '../../../../../../../../tests-shared/neverSettles';
import { useSavedMoveTrees } from '../../../../../../../../shared/useSavedMoveTrees/useSavedMoveTrees';
import { SAVED_MOVE_TREES_QUERY_KEY } from '../../../../../../../../shared/useSavedMoveTrees/useSavedMoveTrees.constants';
import { useMoveFolderTreeItem } from './useMoveFolderTreeItem';

afterEach(() => {
  vi.restoreAllMocks();
});

// London, Caro-Kann and Slav, in that order, with every request held until the
// test answers it.
function renderHeldMoves() {
  const requests: { url: string; answer: (response: Response) => void }[] = [];
  // mock-reason: what shows between a save and its refetch depends on when each
  // is answered, which the local server can't control.
  vi.spyOn(window, 'fetch').mockImplementation(
    (input) =>
      new Promise((answer) => requests.push({ url: String(input), answer })),
  );
  // Not createQueryClient, which signs the user out once it finds no session.
  const client = new QueryClient({
    defaultOptions: QUERY_CLIENT_DEFAULT_OPTIONS,
  });
  client.setQueryData(authUserQuery.queryKey, buildUser({ id: 'user' }));
  client.setQueryData([SAVED_MOVE_TREES_QUERY_KEY, 'user'], {
    folders: ['London', 'Caro-Kann', 'Slav'].map((name) =>
      buildMoveTreeFolder({ id: name, name }),
    ),
    move_trees: [],
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <Suspense>{children}</Suspense>
    </QueryClientProvider>
  );
  const { result } = renderHook(
    () => ({
      ...useMoveFolderTreeItem(() => {}),
      savedMoveTrees: useSavedMoveTrees(),
    }),
    { wrapper },
  );
  const sent = (rpc: string) =>
    requests.filter(({ url }) => url.endsWith(`/rpc/${rpc}`));

  return {
    client,
    saves: () => sent('move_folder'),
    refetches: () => sent('get_repertoire'),
    order: () => result.current.savedMoveTrees.folders.map(({ name }) => name),
    dropBefore: (id: string, targetId: string) =>
      act(() =>
        result.current.move(
          { id, kind: 'folder' },
          { mode: 'before', targetId, parentId: null },
        ),
      ),
  };
}

// Caro-Kann dropped before London, then Slav before Caro-Kann, with the first
// save under way.
async function renderTwoHeldMoves() {
  const held = renderHeldMoves();
  await held.dropBefore('Caro-Kann', 'London');
  await held.dropBefore('Slav', 'Caro-Kann');
  await waitFor(() => expect(held.saves()).toHaveLength(1));
  return held;
}

const saved = () => new Response(null, { status: 204 });

it('shows the new order before it saves, then refetches', async () => {
  // Given three folders
  const { saves, refetches, order, dropBefore } = renderHeldMoves();

  // When Caro-Kann is dropped before London
  await dropBefore('Caro-Kann', 'London');

  // Then it shows first while the save is under way
  await waitFor(() => expect(saves()).toHaveLength(1));
  expect(order()).toEqual(['Caro-Kann', 'London', 'Slav']);
  expect(refetches()).toHaveLength(0);

  // When the save finishes
  saves()[0].answer(saved());

  // Then the move trees are refetched
  await waitFor(() => expect(refetches()).toHaveLength(1));
});

it('refetches once, after the last of several moves has saved', async () => {
  // Given two moves made in quick succession
  const { saves, refetches } = await renderTwoHeldMoves();

  // When the first is saved
  saves()[0].answer(saved());

  // Then the second is sent, with no refetch yet
  await waitFor(() => expect(saves()).toHaveLength(2));
  expect(refetches()).toHaveLength(0);

  // When the second is saved
  saves()[1].answer(saved());

  // Then there is one refetch
  await waitFor(() => expect(refetches()).toHaveLength(1));
});

it('puts back the order from before the first move to fail', async () => {
  // Given two moves made in quick succession
  const { saves, refetches, order } = await renderTwoHeldMoves();

  // When the first fails to save
  saves()[0].answer(Response.json({ message: 'no' }, { status: 403 }));

  // Then the first order is back before the refetch answers, and the second is
  // never sent
  await waitFor(() => expect(refetches()).toHaveLength(1));
  expect(order()).toEqual(['London', 'Caro-Kann', 'Slav']);
  expect(saves()).toHaveLength(1);
});

it('leaves other queries alone, and does not wait on other saves', async () => {
  // Given another query loaded, one still loading, and something else saving
  const { client, saves, refetches, dropBefore } = renderHeldMoves();
  client.setQueryData(['loaded'], 'data');
  void client.prefetchQuery({ queryKey: ['loading'], queryFn: neverSettles });
  void client
    .getMutationCache()
    .build(client, { mutationFn: neverSettles })
    .execute(undefined);

  // When a move is made and saved
  await dropBefore('Caro-Kann', 'London');
  await waitFor(() => expect(saves()).toHaveLength(1));
  saves()[0].answer(saved());

  // Then only the move trees are refetched
  await waitFor(() => expect(refetches()).toHaveLength(1));
  expect(client.getQueryState(['loaded'])?.isInvalidated).toBe(false);
  expect(client.getQueryState(['loading'])?.fetchStatus).toBe('fetching');
});
