import type { User } from '@supabase/supabase-js';
import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { createElement } from 'react';
import { authUserQuery } from '../../../shared/authUserQuery/authUserQuery';
import { createQueryClient } from '../../../elements/createQueryClient/createQueryClient';
import { MoveTreeDetails } from '../elements/MoveTreeDetails/MoveTreeDetails';
import { MOVE_TREE_QUERY_KEY } from '../elements/MoveTreeDetails/elements/useMoveTree/useMoveTree.constants';
import type { Side } from '../../../shared/Side/Side';

const MOVE_TREE_ID = '7c3e1d2a-5b4f-4e6a-9c8d-1f2e3a4b5c6d';

export function renderMoveTreeDetails(
  moveTree: { name: string; side: Side; start_fen?: string } | null,
) {
  const client = createQueryClient();
  const user: User = {
    id: 'user',
    app_metadata: {},
    user_metadata: {},
    aud: 'authenticated',
    created_at: '2026-01-01T00:00:00Z',
  };
  client.setQueryData(authUserQuery.queryKey, user);
  client.setQueryData(
    [MOVE_TREE_QUERY_KEY, 'user', MOVE_TREE_ID],
    moveTree && { start_fen: null, ...moveTree },
  );
  return render(
    createElement(
      QueryClientProvider,
      { client },
      createElement(MoveTreeDetails, { moveTreeId: MOVE_TREE_ID }),
    ),
  );
}
