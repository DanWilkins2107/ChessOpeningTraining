import { act, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import type { ChosenMoveTreesState } from '../../shared/ChosenMoveTreesState/ChosenMoveTreesState';
import { failRequestsTo } from '../../tests-shared/failRequestsTo';
import { move } from '../../tests-shared/moveNode';
import { playSquares } from '../../tests-shared/playBoard';
import { renderSettledAt } from '../../tests-shared/renderAt';
import { createTestUser } from '../../tests-shared/testUser';

afterEach(() => {
  vi.restoreAllMocks();
});

it('trains the chosen move trees only', async () => {
  // Given a signed-in user with a White tree and a Black one
  const trainer = await createTestUser();
  const client = await trainer.signedInClient();
  const { data, error } = await client
    .from('move_trees')
    .insert([
      { name: 'London', side: 'white', moves: [move('d4')] },
      { name: 'Empty', side: 'black', moves: [] },
    ])
    .select('id, side');
  if (error) throw error;
  await trainer.signIn();
  const router = await renderSettledAt('/train');
  const openSession = (side: string) => {
    const state: ChosenMoveTreesState = {
      chosenMoveTreeIds: data
        .filter((tree) => tree.side === side)
        .map(({ id }) => id),
    };
    return act(() => router.navigate('/train/session', { state }));
  };

  // When a session opens with the empty tree
  await openSession('black');

  // Then there is nothing to train
  expect(
    await screen.findByRole('heading', { name: 'Nothing to train yet' }),
  ).toBeInTheDocument();

  // When one opens with the other tree
  await openSession('white');

  // Then it asks for that tree's line
  expect(await screen.findByText('Play the line as White')).toBeInTheDocument();
});

it('says so when the move trees fail to load', async () => {
  // Given a signed-in user whose move trees fail to load
  const trainer = await createTestUser();
  await trainer.signIn();
  failRequestsTo('/rest/v1/rpc/get_move_trees');

  // When they open a session
  await renderSettledAt('/train/session');

  // Then it says so
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't load your training session",
  );
});

it('says so when the board settings fail to load', async () => {
  // Given a signed-in user whose settings fail to load
  const trainer = await createTestUser();
  await trainer.signIn();
  failRequestsTo('/rest/v1/profiles');

  // When they open a session
  await renderSettledAt('/train/session');

  // Then it says so
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't load all the settings, try again",
  );
});

it('stays on the loading screen once out of sync', async () => {
  // Given a line whose move is no longer in the saved tree
  const trainer = await createTestUser();
  const client = await trainer.signedInClient();
  const { error } = await client
    .from('move_trees')
    .insert({ name: 'Open', side: 'white', moves: [move('e4')] });
  if (error) throw error;
  await trainer.signIn();
  await renderSettledAt('/train/session');
  await screen.findByText('Play the line as White');
  const realFetch = window.fetch;
  // mock-reason: the test stack runs without the edge runtime, so train-moves
  // can't be called for real. Every other request is real.
  vi.spyOn(window, 'fetch').mockImplementation((input, init) =>
    String(input).endsWith('/functions/v1/train-moves')
      ? Promise.resolve(Response.json({}, { status: 409 }))
      : realFetch(input, init),
  );

  // When its move is played
  playSquares('e2', 'e4');

  // Then training stops on the loading screen
  expect(
    await screen.findByRole('status', { name: 'Loading board' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('1 move trained')).not.toBeInTheDocument();
});
