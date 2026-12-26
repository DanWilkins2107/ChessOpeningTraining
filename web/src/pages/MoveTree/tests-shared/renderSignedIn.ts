import type { User } from '@supabase/supabase-js';
import { QueryClientProvider, type QueryKey } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { createElement, type ReactElement } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { onTestFinished, vi } from 'vitest';
import { authUserQuery } from '../../../shared/authUserQuery/authUserQuery';
import { createQueryClient } from '../../../elements/createQueryClient/createQueryClient';
import { authSettled } from '../../../tests-shared/authSettled';

export async function renderSignedIn(
  element: ReactElement,
  cached: [QueryKey, unknown][] = [],
) {
  const client = createQueryClient();
  await authSettled();
  const user: User = {
    id: 'user',
    app_metadata: {},
    user_metadata: {},
    aud: 'authenticated',
    created_at: '2026-01-01T00:00:00Z',
  };
  client.setQueryData(authUserQuery.queryKey, user);
  for (const [key, data] of cached) client.setQueryData(key, data);
  // mock-reason: the moves are always fetched, and unit tests have no server.
  const fetch = vi
    .spyOn(window, 'fetch')
    .mockImplementation(async () =>
      Response.json({ moves: [], moves_version: 0 }),
    );
  onTestFinished(() => fetch.mockRestore());
  return render(
    createElement(
      QueryClientProvider,
      { client },
      createElement(MemoryRouter, null, element),
    ),
  );
}
