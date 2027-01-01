import { supabase } from '../../../../supabase';
import type { CreatedMoveTree } from '../../shared/CreatedMoveTree/CreatedMoveTree';
import type { NewMoveTree } from '../../shared/NewMoveTree/NewMoveTree';

export async function insertMoveTree({
  folderId,
  name,
  side,
  startFen,
  moves,
}: NewMoveTree): Promise<CreatedMoveTree> {
  const { data, error } = await supabase
    .from('move_trees')
    .insert({
      folder_id: folderId,
      name: name.trim(),
      side,
      start_fen: startFen,
      moves,
    })
    .select('id, name')
    .single();
  if (error) throw error;
  return data;
}
