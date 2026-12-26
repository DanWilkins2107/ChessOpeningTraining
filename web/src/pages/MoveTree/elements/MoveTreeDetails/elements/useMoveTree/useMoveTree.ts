import type { PostgrestMaybeSingleResponse } from '@supabase/supabase-js';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../../../supabase';
import { MOVE_TREE_QUERY_KEY } from './useMoveTree.constants';
import type { Side } from '../../../../../../shared/Side/Side';

type MoveTreeResponse = PostgrestMaybeSingleResponse<{
  name: string;
  side: Side;
  start_fen: string | null;
  folder_id: string | null;
}>;

async function fetchMoveTree(moveTreeId: string) {
  const { data, error }: MoveTreeResponse = await supabase
    .from('move_trees')
    .select('name, side, start_fen, folder_id')
    .eq('id', moveTreeId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export function useMoveTree(moveTreeId: string) {
  const userId = useAuthenticatedUser().id;
  const { data: moveTree, refetch } = useSuspenseQuery({
    queryKey: [MOVE_TREE_QUERY_KEY, userId, moveTreeId],
    queryFn: () => fetchMoveTree(moveTreeId),
  });
  return { moveTree, refetch };
}
