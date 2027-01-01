import { act, renderHook, waitFor } from '@testing-library/react';
import { expect, it } from 'vitest';
import { move, rated } from '../../tests-shared/moveNode';
import { queryWrapper } from '../../tests-shared/queryWrapper';
import { createTestUser } from '../../tests-shared/testUser';
import { buildConfidence } from '../../shared/Confidence/Confidence.builder.test';
import { createQueryClient } from '../createQueryClient/createQueryClient';
import { buildExercise } from '../../shared/Exercise/Exercise.builder.test';
import { CONFIDENCES_QUERY_KEY } from '../../shared/confidencesQuery/confidencesQuery.constants';
import { useExercises } from './useExercises';
import { START_FEN } from '../../tests-shared/startPosition';

const E4_TREES = [{ startFen: START_FEN, white: [move('e4')], black: [] }];

it('derives the exercises again when a confidence changes', async () => {
  // Given a signed-in user who has not trained 1. e4
  const trainer = await createTestUser();
  await trainer.signIn();
  const client = createQueryClient();
  const { result } = renderHook(() => useExercises(E4_TREES), {
    wrapper: queryWrapper(client),
  });
  const line = buildExercise({ path: ['e4'] });
  await waitFor(() =>
    expect(result.current?.exercises).toEqual([{ ...line, status: 'unseen' }]),
  );

  // When its confidence reaches the max
  act(() => {
    client.setQueryData(
      [CONFIDENCES_QUERY_KEY, trainer.user.id],
      [buildConfidence({ confidence: 5 })],
    );
  });

  // Then its line is finished, and its tree holds the new confidence
  await waitFor(() =>
    expect(result.current.exercises).toEqual([{ ...line, status: 'finished' }]),
  );
  expect(result.current.trees[0].white).toEqual([rated(5, 'e4')]);
});
