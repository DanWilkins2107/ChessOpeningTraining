import type { User } from '@supabase/supabase-js';
import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { createElement } from 'react';
import { onTestFinished, vi } from 'vitest';
import { authUserQuery } from '../../../elements/authUserQuery/authUserQuery';
import { createQueryClient } from '../../../elements/createQueryClient/createQueryClient';
import { authSettled } from '../../../tests-shared/authSettled';
import { MoveTreeDetails } from '../elements/MoveTreeDetails/MoveTreeDetails';
import { MOVE_TREE_QUERY_KEY } from '../elements/useMoveTree/useMoveTree.constants';
import type { Side } from '../../../shared/Side/Side';

const MOVE_TREE_ID = '7c3e1d2a-5b4f-4e6a-9c8d-1f2e3a4b5c6d';

export async function renderMoveTreeDetails(
  moveTree: { name: string; side: Side } | null,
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
  client.setQueryData([MOVE_TREE_QUERY_KEY, 'user', MOVE_TREE_ID], moveTree);
  // mock-reason: the moves are always fetched, and unit tests have no server.
  const fetch = vi
    .spyOn(window, 'fetch')
    .mockImplementation(async () => Response.json({ moves: [] }));
  onTestFinished(() => fetch.mockRestore());
  return render(
    createElement(
      QueryClientProvider,
      { client },
      createElement(MoveTreeDetails, { moveTreeId: MOVE_TREE_ID }),
    ),
  );
}
