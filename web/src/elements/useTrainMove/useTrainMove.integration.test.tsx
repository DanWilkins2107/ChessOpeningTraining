import { QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { Suspense } from 'react';
import type { ReactNode } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { localDay } from '../../shared/localDay/localDay';
import { Side } from '../../shared/Side/Side';
import { buildConfidence } from '../Confidence/Confidence.builder.test';
import { chosenTree, move } from '../../tests-shared/moveNode';
import { START_KEY } from '../../tests-shared/startPosition';
import { adminClient, createTestUser } from '../../tests-shared/testUser';
import { createQueryClient } from '../createQueryClient/createQueryClient';
import { useConfidences } from '../useConfidences/useConfidences';
import { useTrainMove } from './useTrainMove';

afterEach(() => {
  vi.restoreAllMocks();
});

const isTrainMovesRequest = (input: RequestInfo | URL) =>
  String(input).endsWith('/functions/v1/train-moves');

function replyToTrainMoves(reply: () => Promise<Response>) {
  const realFetch = window.fetch;
  // mock-reason: the test stack runs without the edge runtime, so train-moves can't be called for real. Every
  // other request is real.
  return vi
    .spyOn(window, 'fetch')
    .mockImplementation((input, init) =>
      isTrainMovesRequest(input) ? reply() : realFetch(input, init),
    );
}

const trainMovesBodies = (fetchSpy: ReturnType<typeof replyToTrainMoves>) =>
  fetchSpy.mock.calls
    .filter(([input]) => isTrainMovesRequest(input))
    .map(([, init]) => JSON.parse(String(init?.body)));

async function answerE4OnServer(ownerId: string, correct: boolean) {
  const { error } = await adminClient.from('training_events').insert({
    owner_id: ownerId,
    side: Side.White,
    position: START_KEY,
    san: 'e4',
    correct,
    day: new Date().toISOString().slice(0, 10),
  });
  if (error) throw error;
}

// A signed-in trainer whose confidences have loaded, with 1. e4 at 2.
async function renderTrainMoveTestingHarness() {
  const trainer = await createTestUser();
  await answerE4OnServer(trainer.user.id, true);
  await answerE4OnServer(trainer.user.id, true);
  await trainer.signIn();
  const client = createQueryClient();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <Suspense>{children}</Suspense>
    </QueryClientProvider>
  );
  const { result } = renderHook(
    () => ({ ...useTrainMove(TREES), confidences: useConfidences() }),
    { wrapper },
  );
  await waitFor(() =>
    expect(result.current?.confidences).toEqual([
      buildConfidence({ confidence: 2 }),
    ]),
  );
  return { result, trainerId: trainer.user.id };
}

const TREES = [chosenTree('e4-tree', [move('e4')])];
const E4_RIGHT = { side: Side.White, path: ['e4'], correct: true };

it('updates the confidence without waiting for the send', async () => {
  // Given train-moves never replies
  replyToTrainMoves(() => new Promise<Response>(() => {}));
  const { result } = await renderTrainMoveTestingHarness();

  // When 1. e4 is answered right
  act(() => void result.current.trainMove(E4_RIGHT));

  // Then its confidence goes up at once
  await waitFor(() =>
    expect(result.current.confidences).toEqual([
      buildConfidence({ confidence: 3 }),
    ]),
  );
});

it('sends the move as a training event for the local day', async () => {
  // Given train-moves records it
  const fetchSpy = replyToTrainMoves(() =>
    Promise.resolve(new Response(null, { status: 204 })),
  );
  const { result } = await renderTrainMoveTestingHarness();

  // When 1. e4 is answered right
  await act(() => result.current.trainMove(E4_RIGHT));

  // Then one event is sent for it, and nothing is out of sync
  expect(trainMovesBodies(fetchSpy)).toEqual([
    {
      ...E4_RIGHT,
      moveTreeId: 'e4-tree',
      position: START_KEY,
      san: 'e4',
      day: localDay(new Date()),
    },
  ]);
  expect(result.current.outOfSync).toBe(false);
});

it('keeps the local change when the send fails', async () => {
  // Given train-moves fails
  const fetchSpy = replyToTrainMoves(() =>
    Promise.resolve(Response.json({ error: 'Boom' }, { status: 500 })),
  );
  const { result } = await renderTrainMoveTestingHarness();

  // When 1. e4 is answered right
  await act(() => result.current.trainMove(E4_RIGHT));

  // Then it is not retried, the confidence keeps its change, and nothing is out of sync
  expect(trainMovesBodies(fetchSpy)).toHaveLength(1);
  await waitFor(() =>
    expect(result.current.confidences).toEqual([
      buildConfidence({ confidence: 3 }),
    ]),
  );
  expect(result.current.outOfSync).toBe(false);
});

it('refetches and stays out of sync when the saved trees lack the move', async () => {
  // Given 1. e4 was also answered wrong on another device, and train-moves does not find it
  replyToTrainMoves(() =>
    Promise.resolve(
      Response.json({ error: 'Move not found' }, { status: 409 }),
    ),
  );
  const { result, trainerId } = await renderTrainMoveTestingHarness();
  await answerE4OnServer(trainerId, false);

  // When 1. e4 is answered right
  await act(() => result.current.trainMove(E4_RIGHT));

  // Then it is out of sync, and the server's confidence replaces the local one
  expect(result.current.outOfSync).toBe(true);
  await waitFor(() =>
    expect(result.current.confidences).toEqual([
      buildConfidence({ confidence: 1 }),
    ]),
  );
});
