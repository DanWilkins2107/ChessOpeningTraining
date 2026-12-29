import { QueryClient } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { authUserQuery } from '../../../../../../shared/authUserQuery/authUserQuery';
import { buildConfidence } from '../../../../../../shared/Confidence/Confidence.builder.test';
import { Side } from '../../../../../../shared/Side/Side';
import { CONFIDENCES_QUERY_KEY } from '../../../../../../shared/confidencesQuery/confidencesQuery.constants';
import { buildUser } from '../../../../../../tests-shared/buildUser';
import { chosenTree, move } from '../../../../../../tests-shared/moveNode';
import { neverSettles } from '../../../../../../tests-shared/neverSettles';
import { queryWrapper } from '../../../../../../tests-shared/queryWrapper';
import { START_FEN } from '../../../../../../tests-shared/startPosition';
import { useTrainMove } from './useTrainMove';

afterEach(() => {
  vi.restoreAllMocks();
});

it('leaves other queries loading', async () => {
  // Given loaded confidences and another query still loading

  // mock-reason: the test stack runs without the edge runtime, so train-moves can't be called for real.
  vi.spyOn(window, 'fetch').mockImplementation(neverSettles);
  const user = buildUser();
  const confidencesKey = [CONFIDENCES_QUERY_KEY, user.id];
  // Not createQueryClient, which signs the user out once it finds no session.
  const client = new QueryClient();
  client.setQueryData(authUserQuery.queryKey, user);
  client.setQueryData(confidencesKey, []);
  void client.prefetchQuery({ queryKey: ['loading'], queryFn: neverSettles });
  const trees = [chosenTree('e4_tree', [move('e4')])];
  const { result } = renderHook(() => useTrainMove(trees), {
    wrapper: queryWrapper(client),
  });

  // When 1. e4 is answered right
  act(
    () =>
      void result.current.trainMove({
        side: Side.White,
        startFen: START_FEN,
        path: ['e4'],
        correct: true,
      }),
  );

  // Then its confidence goes up and the other query is still loading
  await waitFor(() =>
    expect(client.getQueryData(confidencesKey)).toEqual([buildConfidence()]),
  );
  expect(client.getQueryState(['loading'])?.fetchStatus).toBe('fetching');
});
