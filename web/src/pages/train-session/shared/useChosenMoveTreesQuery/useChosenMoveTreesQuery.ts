import { queryOptions } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { chosenMoveTreesStateSchema } from './elements/chosenMoveTreesStateSchema/chosenMoveTreesStateSchema';
import { fetchMoveTrees } from './elements/fetchMoveTrees/fetchMoveTrees';
import { CHOSEN_MOVE_TREES_QUERY_KEY } from './useChosenMoveTreesQuery.constants';

// The move trees named in the router state, or every one the user has when it
// names none. Ids that match none of the user's trees, e.g. a deleted one, are
// left out.
export function useChosenMoveTreesQuery(userId: string) {
  const state = chosenMoveTreesStateSchema.safeParse(useLocation().state);
  const ids = state.data?.chosenMoveTreeIds ?? [];
  return queryOptions({
    queryKey: [CHOSEN_MOVE_TREES_QUERY_KEY, userId, ids],
    queryFn: () => fetchMoveTrees(ids),
    // The trees stay as they were when the session opened, and each session
    // loads them afresh.
    staleTime: Infinity,
    gcTime: 0,
  });
}
