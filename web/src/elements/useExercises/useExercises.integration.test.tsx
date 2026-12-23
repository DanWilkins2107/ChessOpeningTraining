import { QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { Suspense } from 'react';
import type { ReactNode } from 'react';
import { expect, it } from 'vitest';
import { move } from '../../tests-shared/moveNode';
import { createTestUser } from '../../tests-shared/testUser';
import { buildConfidence } from '../Confidence/Confidence.builder.test';
import { createQueryClient } from '../createQueryClient/createQueryClient';
import { buildExercise } from '../Exercise/Exercise.builder.test';
import { CONFIDENCES_QUERY_KEY } from '../useConfidences/useConfidences.constants';
import { useExercises } from './useExercises';

const TREES = { white: [move('e4')], black: [] };

it('derives the exercises again when a confidence changes', async () => {
  // Given a signed-in user who has not trained 1. e4
  const trainer = await createTestUser();
  await trainer.signIn();
  const client = createQueryClient();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <Suspense>{children}</Suspense>
    </QueryClientProvider>
  );
  const { result } = renderHook(() => useExercises(TREES), { wrapper });
  const line = buildExercise({ path: ['e4'] });
  await waitFor(() =>
    expect(result.current).toEqual([{ ...line, status: 'unseen' }]),
  );

  // When its confidence reaches the max
  act(() => {
    client.setQueryData(
      [CONFIDENCES_QUERY_KEY, trainer.user.id],
      [buildConfidence({ confidence: 5 })],
    );
  });

  // Then its line is finished
  await waitFor(() =>
    expect(result.current).toEqual([{ ...line, status: 'finished' }]),
  );
});
