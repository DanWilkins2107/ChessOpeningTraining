// fallow-ignore-file unused-file -- 357a3b13 2027-01-29 landed ahead of autosave (861c4b5e), its first consumer.
import type { PostgrestError } from '@supabase/supabase-js';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode';
import { useAuthenticatedUser } from '../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../../../../../supabase';
import { MOVES_QUERY_KEY } from '../../shared/useMoves/useMoves.constants';

async function saveMoves(moveTreeId: string, moves: MoveNode[]) {
  const { error } = await supabase
    .from('move_trees')
    .update({ moves })
    .eq('id', moveTreeId)
    .select('id')
    .single();
  if (error) throw error;
}

export function useSaveMoves(moveTreeId: string) {
  const userId = useAuthenticatedUser().id;
  const queryClient = useQueryClient();
  const key = [MOVES_QUERY_KEY, userId, moveTreeId];
  const { mutateAsync } = useMutation<void, PostgrestError, MoveNode[]>({
    // useMoves waits for saves with this key.
    mutationKey: key,
    mutationFn: (moves) => saveMoves(moveTreeId, moves),
    onSuccess: (_, moves) => queryClient.setQueryData<MoveNode[]>(key, moves),
  });

  return mutateAsync;
}
