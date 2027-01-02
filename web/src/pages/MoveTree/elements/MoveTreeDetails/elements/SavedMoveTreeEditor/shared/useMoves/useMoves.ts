import { useQuery, useQueryClient } from '@tanstack/react-query';
import { savesFinished } from '../../../../../../../../shared/savesFinished/savesFinished';
import { useAuthenticatedUser } from '../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { MOVES_QUERY_KEY } from './useMoves.constants';
import { fetchMoves } from './elements/fetchMoves/fetchMoves';

export function useMoves(moveTreeId: string) {
  const userId = useAuthenticatedUser().id;
  const queryClient = useQueryClient();
  const key = [MOVES_QUERY_KEY, userId, moveTreeId];
  const { data, error, isFetchedAfterMount, fetchStatus } = useQuery({
    queryKey: key,
    queryFn: async () => {
      await savesFinished(queryClient, key);
      return fetchMoves(moveTreeId);
    },
    refetchOnMount: 'always',
    // No refetches after that: a failed one would unmount an open editor.
    staleTime: Infinity,
  });

  // Not throwOnError: it stops a failed load being retried on the next visit.
  if (error && fetchStatus === 'idle') throw error;

  // Never cached moves: they may be older than the stored ones.
  // A save finishing also counts as fetched, so check the fetch is over too.
  return isFetchedAfterMount && fetchStatus === 'idle' ? data : undefined;
}
