import { QueryClient } from '@tanstack/react-query';
import { act, render, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { authUserQuery } from '../../../../../../shared/authUserQuery/authUserQuery';
import { buildUser } from '../../../../../../tests-shared/buildUser';
import { queryWrapper } from '../../../../../../tests-shared/queryWrapper';
import { HomeStatusPrefetch } from './HomeStatusPrefetch';

afterEach(() => {
  vi.restoreAllMocks();
});

function renderPrefetch() {
  // mock-reason: only the requests sent are under test, before any is answered.
  const fetchSpy = vi
    .spyOn(window, 'fetch')
    .mockImplementation(() => new Promise(() => {}));
  // Not createQueryClient, which signs the user out once it finds no session.
  const client = new QueryClient();
  const signInAs = (id: string) =>
    client.setQueryData(authUserQuery.queryKey, buildUser({ id }));
  signInAs('first');
  render(<HomeStatusPrefetch>Status</HomeStatusPrefetch>, {
    wrapper: queryWrapper(client),
  });
  const requests = () =>
    fetchSpy.mock.calls.map(([input]) => {
      const { pathname, searchParams } = new URL(String(input));
      return [pathname, searchParams.get('select')];
    });
  return { signInAs, requests };
}

const BOTH_LOADS = [
  ['/rest/v1/training_days', 'day,moves_trained'],
  ['/rest/v1/daily_tests', 'line_index,score'],
];

it('starts both loads without a card asking for them', async () => {
  // Given a signed-in user and no card

  // When the prefetch renders
  const { requests } = renderPrefetch();

  // Then training progress and the daily test are both requested
  await waitFor(() => expect(requests()).toEqual(BOTH_LOADS));
});

it('loads again for another user', async () => {
  // Given both loads were started for one user
  const { signInAs, requests } = renderPrefetch();
  await waitFor(() => expect(requests()).toEqual(BOTH_LOADS));

  // When another user signs in
  act(() => void signInAs('second'));

  // Then both are requested again
  await waitFor(() =>
    expect(requests()).toEqual([...BOTH_LOADS, ...BOTH_LOADS]),
  );
});
