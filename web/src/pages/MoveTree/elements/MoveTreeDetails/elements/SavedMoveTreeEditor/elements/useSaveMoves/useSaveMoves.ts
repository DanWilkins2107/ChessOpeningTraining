import type { PostgrestError } from '@supabase/supabase-js';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthenticatedUser } from '../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../../../../../supabase';
import type { SavedMoves } from '../../shared/SavedMoves/SavedMoves';
import { MOVES_QUERY_KEY } from '../../shared/useMoves/useMoves.constants';

async function saveMoves(id: string, { moves, version }: SavedMoves) {
  const { data, error } = await supabase.rpc('save_moves', {
    id,
    moves,
    moves_version: version,
  });
  if (error) throw error;
  return data;
}

export function useSaveMoves(moveTreeId: string) {
  const userId = useAuthenticatedUser().id;
  const queryClient = useQueryClient();
  const key = [MOVES_QUERY_KEY, userId, moveTreeId];
  const { mutateAsync } = useMutation<number, PostgrestError, SavedMoves>({
    // useMoves waits for saves with this key.
    mutationKey: key,
    // Fail while offline, rather than pausing unseen until back online.
    networkMode: 'always',
    mutationFn: (edited) => saveMoves(moveTreeId, edited),
    onSuccess: (version, { moves }) =>
      queryClient.setQueryData<SavedMoves>(key, { moves, version }),
  });

  return mutateAsync;
}
