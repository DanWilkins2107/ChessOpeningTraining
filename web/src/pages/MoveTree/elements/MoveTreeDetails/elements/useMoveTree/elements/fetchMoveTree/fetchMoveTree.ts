import type { PostgrestMaybeSingleResponse } from '@supabase/supabase-js';
import { supabase } from '../../../../../../../../supabase';
import type { MoveTree } from '../../../../shared/MoveTree/MoveTree';

type MoveTreeResponse = PostgrestMaybeSingleResponse<MoveTree>;

export async function fetchMoveTree(moveTreeId: string) {
  const { data, error }: MoveTreeResponse = await supabase
    .from('move_trees')
    .select('name, side, start_fen, folder_id')
    .eq('id', moveTreeId)
    .maybeSingle();
  if (error) throw error;
  return data;
}
