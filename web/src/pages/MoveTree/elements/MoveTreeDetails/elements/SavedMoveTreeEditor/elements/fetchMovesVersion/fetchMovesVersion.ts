import { supabase } from '../../../../../../../../supabase';

export async function fetchMovesVersion(moveTreeId: string) {
  const { data, error } = await supabase
    .from('move_trees')
    .select('moves_version')
    .eq('id', moveTreeId)
    .single();
  if (error) throw error;
  return data.moves_version;
}
