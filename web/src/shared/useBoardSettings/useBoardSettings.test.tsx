import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { buildUser } from '../../tests-shared/buildUser';
import { failRequestsTo } from '../../tests-shared/failRequestsTo';
import { withLoadedSettings } from '../../tests-shared/withLoadedSettings';
import { authUserQuery } from '../authUserQuery/authUserQuery';
import { useBoardSettings } from './useBoardSettings';

afterEach(() => {
  vi.restoreAllMocks();
});

it.each([
  { animate_pieces: true, show_move_hints: false },
  { animate_pieces: false, show_move_hints: true },
])('returns the saved settings $animate_pieces, $show_move_hints', (saved) => {
  const { result } = renderHook(useBoardSettings, {
    wrapper: ({ children }) => withLoadedSettings(children, saved),
  });

  expect(result.current).toEqual({
    animatePieces: saved.animate_pieces,
    showMoveHints: saved.show_move_hints,
  });
});

it('has both on while the settings load, and when they fail to', async () => {
  // Given a signed-in user whose settings will fail to load
  failRequestsTo('/profiles');
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, staleTime: Infinity } },
  });
  client.setQueryData(authUserQuery.queryKey, buildUser());
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  const bothOn = { animatePieces: true, showMoveHints: true };

  // When they are still loading, then both are on
  const { result } = renderHook(useBoardSettings, { wrapper });
  expect(result.current).toEqual(bothOn);

  // When they have failed, then both are still on
  await act(() =>
    vi.waitFor(() =>
      expect(
        client
          .getQueryCache()
          .getAll()
          .map((query) => query.state.status),
      ).toContain('error'),
    ),
  );
  expect(result.current).toEqual(bothOn);
});
