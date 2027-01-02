import { useQuery, useQueryClient } from '@tanstack/react-query';
import { movesSchema } from '../../../../../../../../shared/movesSchema/movesSchema';
import { savesFinished } from '../../../../../../../../shared/savesFinished/savesFinished';
import { useAuthenticatedUser } from '../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../../../../../supabase';
import type { SavedMoves } from '../SavedMoves/SavedMoves';
import { MOVES_QUERY_KEY } from './useMoves.constants';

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
    staleTime: Infinity,
  });

  if (error && fetchStatus === 'idle') throw error;

  return isFetchedAfterMount && fetchStatus === 'idle' ? data : undefined;
}
