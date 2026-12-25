import {
  notifyManager,
  useQuery,
  useQueryClient,
  type QueryClient,
} from '@tanstack/react-query';
import { movesSchema } from '../../../../../../../../shared/movesSchema/movesSchema';
import { useAuthenticatedUser } from '../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../../../../../supabase';
import { MOVES_QUERY_KEY } from './useMoves.constants';

// batchCalls checks after a tick, by when a save queued behind the one that
// just finished has started, so it is waited for too.
const savesFinished = (client: QueryClient, mutationKey: string[]) =>
  new Promise<void>((resolve) => {
    const check = () => {
      if (client.isMutating({ mutationKey }) > 0) return;
      unsubscribe();
      resolve();
    };
    const unsubscribe = client
      .getMutationCache()
      .subscribe(notifyManager.batchCalls(check));
    check();
  });

async function fetchMoves(moveTreeId: string) {
  const { data, error } = await supabase
    .from('move_trees')
    .select('moves')
    .eq('id', moveTreeId)
    .single();
  if (error) throw error;
  return movesSchema.parse(data.moves);
}

// The moves as stored when the caller mounted, or undefined while they load.
// Never cached ones: the editor saves the whole tree, so starting from old
// moves would overwrite newer ones.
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
    // No refetches after that: one would unmount an open editor.
    staleTime: Infinity,
  });

  // Not throwOnError: it stops a failed load being retried on the next visit.
  if (error && fetchStatus === 'idle') throw error;

  // A save finishing also counts as fetched, so check the fetch is over too.
  return isFetchedAfterMount && fetchStatus === 'idle' ? data : undefined;
}
