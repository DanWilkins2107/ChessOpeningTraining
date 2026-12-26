import {
  notifyManager,
  useQuery,
  useQueryClient,
  type QueryClient,
} from '@tanstack/react-query';
import { movesSchema } from '../../../../../../../../shared/movesSchema/movesSchema';
import { useAuthenticatedUser } from '../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../../../../../supabase';
import type { SavedMoves } from '../SavedMoves/SavedMoves';
import { MOVES_QUERY_KEY } from './useMoves.constants';

const savesFinished = (client: QueryClient, mutationKey: string[]) =>
  new Promise<void>((resolve) => {
    const check = () => {
      if (client.isMutating({ mutationKey }) > 0) return;
      unsubscribe();
      resolve();
    };
    // batchCalls checks after a tick, by when a save queued behind the one that
    // just finished has started, so it is waited for too.
    const unsubscribe = client
      .getMutationCache()
      .subscribe(notifyManager.batchCalls(check));
    check();
  });

async function fetchMoves(moveTreeId: string): Promise<SavedMoves> {
  const { data, error } = await supabase
    .from('move_trees')
    .select('moves, moves_version')
    .eq('id', moveTreeId)
    .single();
  if (error) throw error;
  return { moves: movesSchema.parse(data.moves), version: data.moves_version };
}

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
