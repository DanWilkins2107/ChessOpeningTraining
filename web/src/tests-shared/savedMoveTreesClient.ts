import { authUserQuery } from '../shared/authUserQuery/authUserQuery';
import { createQueryClient } from '../elements/createQueryClient/createQueryClient';
import { buildUser } from './buildUser';
import type { SavedMoveTrees } from '../shared/SavedMoveTrees/SavedMoveTrees';
import { SAVED_MOVE_TREES_QUERY_KEY } from '../shared/useSavedMoveTrees/useSavedMoveTrees.constants';

export function savedMoveTreesClient(savedMoveTrees: SavedMoveTrees) {
  const client = createQueryClient();
  client.setQueryData(authUserQuery.queryKey, buildUser({ id: 'user' }));
  client.setQueryData([SAVED_MOVE_TREES_QUERY_KEY, 'user'], savedMoveTrees);
  return client;
}
