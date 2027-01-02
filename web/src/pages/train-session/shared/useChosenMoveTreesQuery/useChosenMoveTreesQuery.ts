import { queryOptions } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { chosenMoveTreesStateSchema } from './elements/chosenMoveTreesStateSchema/chosenMoveTreesStateSchema';
import { fetchMoveTrees } from './elements/fetchMoveTrees/fetchMoveTrees';
import { CHOSEN_MOVE_TREES_QUERY_KEY } from './useChosenMoveTreesQuery.constants';

export function useChosenMoveTreesQuery(userId: string) {
  const state = chosenMoveTreesStateSchema.safeParse(useLocation().state);
  const ids = state.data?.chosenMoveTreeIds ?? [];
  return queryOptions({
    queryKey: [CHOSEN_MOVE_TREES_QUERY_KEY, userId, ids],
    queryFn: () => fetchMoveTrees(ids),
    staleTime: Infinity,
    gcTime: 0,
  });
}
