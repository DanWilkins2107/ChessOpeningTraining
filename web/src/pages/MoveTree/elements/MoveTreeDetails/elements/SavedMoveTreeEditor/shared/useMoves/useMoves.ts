import { useQuery } from '@tanstack/react-query';
import { movesSchema } from '../../../../../../../../shared/movesSchema/movesSchema';
import { useAuthenticatedUser } from '../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../../../../../supabase';
import { MOVES_QUERY_KEY } from './useMoves.constants';

async function fetchMoves(moveTreeId: string) {
  const { data, error } = await supabase
    .from('move_trees')
    .select('moves')
    .eq('id', moveTreeId)
    .single();
  if (error) throw error;
  return movesSchema.parse(data.moves);
}

export function useMoves(moveTreeId: string) {
  const userId = useAuthenticatedUser().id;
  const { data, error, isFetchedAfterMount, fetchStatus } = useQuery({
    queryKey: [MOVES_QUERY_KEY, userId, moveTreeId],
    queryFn: () => fetchMoves(moveTreeId),
    refetchOnMount: 'always',
    // No refetches after that: a failed one would unmount an open editor.
    staleTime: Infinity,
  });

  // Not throwOnError: it stops a failed load being retried on the next visit.
  if (error && fetchStatus === 'idle') throw error;

  // Never cached moves: they may be older than the stored ones.
  return isFetchedAfterMount ? data : undefined;
}
