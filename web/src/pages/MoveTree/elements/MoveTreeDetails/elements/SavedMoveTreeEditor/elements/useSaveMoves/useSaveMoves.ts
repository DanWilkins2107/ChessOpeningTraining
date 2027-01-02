import type { PostgrestError } from '@supabase/supabase-js';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthenticatedUser } from '../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import type { SavedMoves } from '../../shared/SavedMoves/SavedMoves';
import { MOVES_QUERY_KEY } from '../../shared/useMoves/useMoves.constants';
import { saveMoves } from './elements/saveMoves/saveMoves';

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
