import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { createQueryClient } from '../createQueryClient/createQueryClient';
import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { buildConfidence } from '../../shared/Confidence/Confidence.builder.test';
import { ERROR, LoadError, Loading } from '../../tests-shared/loadStates';
import { START_KEY } from '../../tests-shared/startPosition';
import { adminClient, createTestUser } from '../../tests-shared/testUser';
import { useConfidences } from './useConfidences';
import { CONFIDENCES_QUERY_KEY } from './useConfidences.constants';

afterEach(() => {
  vi.restoreAllMocks();
});

function Confidences() {
  return JSON.stringify(useConfidences());
}

function renderConfidences() {
  const client = createQueryClient();
  render(
    <QueryClientProvider client={client}>
      <LoadBoundary Loading={Loading} LoadError={LoadError}>
        <Confidences />
      </LoadBoundary>
    </QueryClientProvider>,
  );
  return client;
}

function failTheConfidencesRequest() {
  const realFetch = window.fetch;
  // mock-reason: the local database cannot be made to fail on demand. Only the
  // confidences request is failed; everything else is real.
  vi.spyOn(window, 'fetch').mockImplementation((input, init) =>
    String(input).includes('/rest/v1/rpc/get_confidences')
      ? Promise.resolve(
          Response.json({ message: 'Server down' }, { status: 500 }),
        )
      : realFetch(input, init),
  );
}

it("loads the user's confidences folded from their training", async () => {
  // Given a signed-in user who answered 1. e4 right twice and wrong once
  const trainer = await createTestUser();
  const { error } = await adminClient.from('training_events').insert(
    [true, true, false].map((correct) => ({
      owner_id: trainer.user.id,
      side: 'white',
      position: START_KEY,
      san: 'e4',
      correct,
      day: new Date().toISOString().slice(0, 10),
    })),
  );
  if (error) throw error;
  await trainer.signIn();

  // When their confidences load
  renderConfidences();

  // Then 1. e4 has 1
  const expected = [
    buildConfidence({ position: START_KEY, san: 'e4', confidence: 1 }),
  ];
  expect(await screen.findByText(JSON.stringify(expected))).toBeInTheDocument();
});

it("fails with the server's error when the request fails", async () => {
  // Given a signed-in user, and a server that fails to load confidences
  const trainer = await createTestUser();
  await trainer.signIn();
  failTheConfidencesRequest();

  // When their confidences load
  const client = renderConfidences();

  // Then loading fails with that error
  expect(await screen.findByText(ERROR)).toBeInTheDocument();
  expect(
    client.getQueryState([CONFIDENCES_QUERY_KEY, trainer.user.id])?.error,
  ).toMatchObject({ message: 'Server down' });
});

it('fails while signed out', async () => {
  // Given no signed-in user

  // When the confidences render
  renderConfidences();

  // Then loading fails
  expect(await screen.findByText(ERROR)).toBeInTheDocument();
});
