import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { createQueryClient } from '../../../../../../../../elements/createQueryClient/createQueryClient';
import { LoadBoundary } from '../../../../../../../../shared/LoadBoundary/LoadBoundary';
import {
  ERROR,
  LOADING,
  LoadError,
  Loading,
} from '../../../../../../../../tests-shared/loadStates';
import { move } from '../../../../../../../../tests-shared/moveNode';
import { isMoveTreesRequest } from '../../../../../../tests-shared/moveTreesRequests';
import { createTestUser } from '../../../../../../../../tests-shared/testUser';
import { useMoves } from './useMoves';
import { MOVES_QUERY_KEY } from './useMoves.constants';

const moves = [move('e4', move('c6', move('d4'), move('Nc3')))];

async function treeOwnerWithMoves() {
  const treeOwner = await createTestUser();
  const client = await treeOwner.signedInClient();
  const { data, error } = await client
    .from('move_trees')
    .insert({ name: 'Caro-Kann', side: 'black', moves })
    .select('id')
    .single();
  if (error) throw error;
  return { treeOwner, moveTreeId: data.id };
}

afterEach(() => {
  vi.restoreAllMocks();
});

function Moves({ moveTreeId }: { moveTreeId: string }) {
  const moves = useMoves(moveTreeId);
  return moves ? JSON.stringify(moves) : LOADING;
}

const movesQueryKey = (userId: string, moveTreeId: string) => [
  MOVES_QUERY_KEY,
  userId,
  moveTreeId,
];

function renderMovesTestingHarness(
  moveTreeId: string,
  client = createQueryClient(),
) {
  const { unmount } = render(
    <QueryClientProvider client={client}>
      <LoadBoundary Loading={Loading} LoadError={LoadError}>
        <Moves moveTreeId={moveTreeId} />
      </LoadBoundary>
    </QueryClientProvider>,
  );
  return { client, unmount };
}

it('is loading while the moves load', () => {
  // Given nothing rendered yet

  // When the harness renders
  renderMovesTestingHarness(crypto.randomUUID());

  // Then it shows as loading
  expect(screen.getByText(LOADING)).toBeInTheDocument();
});

it("loads the treeOwner's moves", async () => {
  // Given a signed-in treeOwner of a tree with moves
  const { treeOwner, moveTreeId } = await treeOwnerWithMoves();
  await treeOwner.signIn();

  // When the moves load
  renderMovesTestingHarness(moveTreeId);

  // Then they come back as stored
  expect(await screen.findByText(JSON.stringify(moves))).toBeInTheDocument();
});

it('loads the stored moves over older ones in the cache', async () => {
  // Given a signed-in treeOwner whose cache holds older moves
  const { treeOwner, moveTreeId } = await treeOwnerWithMoves();
  await treeOwner.signIn();
  const client = createQueryClient();
  client.setQueryData(movesQueryKey(treeOwner.user.id, moveTreeId), [
    move('e4'),
  ]);

  // When the moves load
  renderMovesTestingHarness(moveTreeId, client);

  // Then it is loading, not showing the older moves, until the stored ones come
  expect(await screen.findByText(LOADING)).toBeInTheDocument();
  expect(await screen.findByText(JSON.stringify(moves))).toBeInTheDocument();
});

it('asks for the moves column only', async () => {
  // Given a signed-in treeOwner
  const { treeOwner, moveTreeId } = await treeOwnerWithMoves();
  await treeOwner.signIn();
  // mock-reason: the requests sent are the assertion. Every call is real.
  const fetchSpy = vi.spyOn(window, 'fetch');

  // When the moves load
  renderMovesTestingHarness(moveTreeId);
  await screen.findByText(JSON.stringify(moves));

  // Then the request selects only moves
  const [input] = fetchSpy.mock.calls.find(([url]) => isMoveTreesRequest(url))!;
  expect(new URL(String(input)).searchParams.get('select')).toBe('moves');
});

it("fails for someone else's tree", async () => {
  // Given a signed-in user who does not own the tree
  const { moveTreeId } = await treeOwnerWithMoves();
  const nonOwner = await createTestUser();
  await nonOwner.signIn();

  // When the moves load
  const { client } = renderMovesTestingHarness(moveTreeId);

  // Then loading fails with the database's no-row error
  expect(await screen.findByText(ERROR)).toBeInTheDocument();
  expect(
    client.getQueryState(movesQueryKey(nonOwner.user.id, moveTreeId))?.error,
  ).toMatchObject({
    code: 'PGRST116',
  });
});

it('loads the moves on reopening after a failed load', async () => {
  // Given a signed-in treeOwner whose moves failed to load
  const { treeOwner, moveTreeId } = await treeOwnerWithMoves();
  await treeOwner.signIn();
  const realFetch = window.fetch;
  // mock-reason: the local server can't be made to fail on demand. Requests
  // after the failed load are sent for real.
  const fetchSpy = vi
    .spyOn(window, 'fetch')
    .mockImplementation(async (input, init) =>
      isMoveTreesRequest(input)
        ? Response.json({ message: 'Failed' }, { status: 400 })
        : realFetch(input, init),
    );
  const client = createQueryClient();
  const { unmount } = renderMovesTestingHarness(moveTreeId, client);
  await screen.findByText(ERROR);
  unmount();
  fetchSpy.mockRestore();

  // When the moves are opened again
  renderMovesTestingHarness(moveTreeId, client);

  // Then they load
  expect(await screen.findByText(JSON.stringify(moves))).toBeInTheDocument();
});

it('fails without asking for moves while signed out', async () => {
  // Given no signed-in user

  // mock-reason: the requests sent are the assertion. Every call is real.
  const fetchSpy = vi.spyOn(window, 'fetch');

  // When the moves render
  renderMovesTestingHarness(crypto.randomUUID());

  // Then loading fails and nothing was asked for
  expect(await screen.findByText(ERROR)).toBeInTheDocument();
  expect(fetchSpy.mock.calls.some(([input]) => isMoveTreesRequest(input))).toBe(
    false,
  );
});
