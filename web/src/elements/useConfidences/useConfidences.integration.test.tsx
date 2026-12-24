import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { createQueryClient } from '../createQueryClient/createQueryClient';
import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { buildConfidence } from '../../shared/Confidence/Confidence.builder.test';
import { ERROR, LoadError, Loading } from '../../tests-shared/loadStates';
import { START_KEY } from '../../tests-shared/startPosition';
import { adminClient, createTestUser } from '../../tests-shared/testUser';
import { useConfidences } from './useConfidences';

function Confidences() {
  return JSON.stringify(useConfidences());
}

const renderConfidences = () =>
  render(
    <QueryClientProvider client={createQueryClient()}>
      <LoadBoundary Loading={Loading} LoadError={LoadError}>
        <Confidences />
      </LoadBoundary>
    </QueryClientProvider>,
  );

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

it('fails while signed out', async () => {
  // Given no signed-in user

  // When the confidences render
  renderConfidences();

  // Then loading fails
  expect(await screen.findByText(ERROR)).toBeInTheDocument();
});
