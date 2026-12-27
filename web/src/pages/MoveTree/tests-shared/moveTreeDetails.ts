import { createElement } from 'react';
import { MoveTreeDetails } from '../elements/MoveTreeDetails/MoveTreeDetails';
import { MOVE_TREE_QUERY_KEY } from '../elements/MoveTreeDetails/elements/useMoveTree/useMoveTree.constants';
import { renderSignedIn } from './renderSignedIn';
import { withDataRouter } from './withDataRouter';
import type { Side } from '../../../shared/Side/Side';

const MOVE_TREE_ID = '7c3e1d2a-5b4f-4e6a-9c8d-1f2e3a4b5c6d';

export const renderMoveTreeDetails = (
  moveTree: { name: string; side: Side; start_fen?: string } | null,
) =>
  renderSignedIn(
    withDataRouter(createElement(MoveTreeDetails, { moveTreeId: MOVE_TREE_ID }))
      .element,
    [
      [
        [MOVE_TREE_QUERY_KEY, 'user', MOVE_TREE_ID],
        moveTree && { start_fen: null, folder_id: null, ...moveTree },
      ],
    ],
  );
