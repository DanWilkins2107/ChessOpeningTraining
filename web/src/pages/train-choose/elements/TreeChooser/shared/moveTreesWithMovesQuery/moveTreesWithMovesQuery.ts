import { queryOptions } from '@tanstack/react-query';
import { fetchMoveTrees } from './elements/fetchMoveTrees/fetchMoveTrees';
import { MOVE_TREES_WITH_MOVES_QUERY_KEY } from './moveTreesWithMovesQuery.constants';

export const moveTreesWithMovesQuery = (userId: string) =>
  queryOptions({
    queryKey: [MOVE_TREES_WITH_MOVES_QUERY_KEY, userId],
    queryFn: fetchMoveTrees,
  });
