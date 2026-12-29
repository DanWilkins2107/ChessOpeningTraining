import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { createQueryClient } from '../../../../../../elements/createQueryClient/createQueryClient';
import { LoadBoundary } from '../../../../../../shared/LoadBoundary/LoadBoundary';
import { failRequestsTo } from '../../../../../../tests-shared/failRequestsTo';
import {
  ERROR,
  LoadError,
  Loading,
} from '../../../../../../tests-shared/loadStates';
import { move } from '../../../../../../tests-shared/moveNode';
import {
  BLACK_FIRST_FEN,
  START_KEY,
} from '../../../../../../tests-shared/startPosition';
import {
  adminClient,
  createTestUser,
} from '../../../../../../tests-shared/testUser';
import { useLearnedPercents } from './useLearnedPercents';
import { MOVE_TREES_WITH_MOVES_QUERY_KEY } from '../../shared/moveTreesWithMovesQuery/moveTreesWithMovesQuery.constants';

afterEach(() => {
  vi.restoreAllMocks();
});

function LearnedPercents() {
  return (
    <output>{JSON.stringify(Object.fromEntries(useLearnedPercents()))}</output>
  );
}

function renderLearnedPercents() {
  const client = createQueryClient();
  render(
    <QueryClientProvider client={client}>
      <LoadBoundary Loading={Loading} LoadError={LoadError}>
        <LearnedPercents />
      </LoadBoundary>
    </QueryClientProvider>,
  );
  return client;
}

it("works out how much of each tree is learned from the user's training", async () => {
  // Given a user who got 1. e4 right once, with a tree that has it, one from
  // after 1. e4 and an empty one
  const trainer = await createTestUser();
  const client = await trainer.signedInClient();
  const { data, error } = await client
    .from('move_trees')
    .insert([
      { name: 'Open', side: 'white', moves: [move('e4')], start_fen: null },
      {
        name: 'Replies',
        side: 'white',
        moves: [move('e5')],
        start_fen: BLACK_FIRST_FEN,
      },
      { name: 'Empty', side: 'white', moves: [], start_fen: null },
    ])
    .select('id, name');
  if (error) throw error;
  const { error: eventError } = await adminClient
    .from('training_events')
    .insert({
      owner_id: trainer.user.id,
      side: 'white',
      position: START_KEY,
      san: 'e4',
      correct: true,
      day: new Date().toISOString().slice(0, 10),
    });
  if (eventError) throw eventError;
  await trainer.signIn();

  // When the percents load
  renderLearnedPercents();

  // Then 1. e4 is 1 out of 5, the reply is unlearned and the empty tree has none
  const output = await screen.findByRole('status');
  const idOf = (name: string) =>
    String(data.find((tree) => tree.name === name)?.id);
  expect(JSON.parse(output.textContent)).toEqual({
    [idOf('Open')]: 20,
    [idOf('Replies')]: 0,
    [idOf('Empty')]: null,
  });
});

it("fails with the server's error when the moves fail to load", async () => {
  // Given a signed-in user, and a server that fails to load move trees
  const trainer = await createTestUser();
  await trainer.signIn();
  failRequestsTo('/rest/v1/move_trees');

  // When the percents load
  const client = renderLearnedPercents();

  // Then loading fails with that error
  expect(await screen.findByText(ERROR)).toBeInTheDocument();
  expect(
    client.getQueryState([MOVE_TREES_WITH_MOVES_QUERY_KEY, trainer.user.id])
      ?.error,
  ).toMatchObject({ message: 'Server down' });
});
