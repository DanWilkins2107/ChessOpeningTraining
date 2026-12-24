import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { Side } from '../../shared/Side/Side';
import { ERROR, LoadError, Loading } from '../../tests-shared/loadStates';
import { chosenTree, move } from '../../tests-shared/moveNode';
import { isMoveTreesRequest } from '../../tests-shared/moveTreesRequests';
import { createTestUser } from '../../tests-shared/testUser';
import { createQueryClient } from '../createQueryClient/createQueryClient';
import { useChosenMoveTrees } from './useChosenMoveTrees';
import { CHOSEN_MOVE_TREES_QUERY_KEY } from './useChosenMoveTrees.constants';

afterEach(() => {
  vi.restoreAllMocks();
});

async function signedInTrainer() {
  const trainer = await createTestUser();
  const client = await trainer.signedInClient();

  async function addTree(name: string, side: Side, moves: MoveNode[]) {
    const { data, error } = await client
      .from('move_trees')
      .insert({ name, side, moves })
      .select('id')
      .single();
    if (error) throw error;
    return chosenTree(String(data.id), moves, side);
  }

  const italian = await addTree('Italian', Side.White, [
    move('e4', move('e5')),
  ]);
  const french = await addTree('French', Side.Black, [move('e4', move('e6'))]);
  const london = await addTree('London', Side.White, [move('d4')]);
  await trainer.signIn();
  return { userId: trainer.user.id, italian, french, london };
}

function ChosenMoveTrees() {
  return <output>{JSON.stringify(useChosenMoveTrees())}</output>;
}

function renderChosenMoveTrees(search: string) {
  const client = createQueryClient();
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[`/${search}`]}>
        <LoadBoundary Loading={Loading} LoadError={LoadError}>
          <ChosenMoveTrees />
        </LoadBoundary>
      </MemoryRouter>
    </QueryClientProvider>,
  );
  return client;
}

async function expectLoaded(trees: unknown[]) {
  const output = await screen.findByRole('status');
  const loaded: unknown = JSON.parse(output.textContent);
  expect(loaded).toHaveLength(trees.length);
  expect(loaded).toEqual(expect.arrayContaining(trees));
}

it('loads only the trees in the URL, with their moves', async () => {
  // Given a signed-in user with three trees
  const { italian, french } = await signedInTrainer();

  // When the URL names two of them
  renderChosenMoveTrees(`?tree=${italian.id}&tree=${french.id}`);

  // Then those two load
  await expectLoaded([italian, french]);
});

it('loads the whole repertoire when the URL names no trees', async () => {
  // Given a signed-in user with three trees
  const { italian, french, london } = await signedInTrainer();

  // When the URL names none
  renderChosenMoveTrees('');

  // Then all three load
  await expectLoaded([italian, french, london]);
});

it("leaves out ids that aren't the user's trees", async () => {
  // Given a signed-in user with three trees
  const { italian } = await signedInTrainer();

  // When the URL also names a missing tree and a malformed id
  renderChosenMoveTrees(
    `?tree=${italian.id}&tree=${crypto.randomUUID()}&tree=nonsense`,
  );

  // Then only their own tree loads
  await expectLoaded([italian]);
});

it('loads no trees when every id in the URL is malformed', async () => {
  // Given a signed-in user with three trees
  await signedInTrainer();

  // When the URL names only a malformed id
  renderChosenMoveTrees('?tree=nonsense');

  // Then nothing loads, rather than the whole repertoire
  await expectLoaded([]);
});

it("fails with the server's error when the request fails", async () => {
  // Given a signed-in user, and a server that fails to load trees
  const { userId } = await signedInTrainer();
  const realFetch = window.fetch;
  // mock-reason: the local database cannot be made to fail on demand. Only the
  // move trees request is failed; everything else is real.
  vi.spyOn(window, 'fetch').mockImplementation((input, init) =>
    isMoveTreesRequest(input)
      ? Promise.resolve(
          Response.json({ message: 'Server down' }, { status: 500 }),
        )
      : realFetch(input, init),
  );

  // When the trees load
  const client = renderChosenMoveTrees('');

  // Then loading fails with that error
  expect(await screen.findByText(ERROR)).toBeInTheDocument();
  expect(
    client.getQueryState([CHOSEN_MOVE_TREES_QUERY_KEY, userId, []])?.error,
  ).toMatchObject({ message: 'Server down' });
});
