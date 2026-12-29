import { supabase } from '../../supabase';
import type { MoveNode } from '../MoveNode/MoveNode';
import type { Side } from '../Side/Side';

type NewMoveTree = {
  folderId: string | null;
  name: string;
  side: Side;
  startFen?: string | null;
  moves?: MoveNode[];
};

type CreatedMoveTree = { id: string; name: string };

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
