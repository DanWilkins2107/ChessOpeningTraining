import { supabase } from '../../../../../../../../../../supabase';
import type { SavedMoves } from '../../../../shared/SavedMoves/SavedMoves';

export async function saveMoves(id: string, { moves, version }: SavedMoves) {
  const { data, error } = await supabase.rpc('save_moves', {
    id,
    moves,
    moves_version: version,
  });
  if (error) throw error;
  return data;
}
