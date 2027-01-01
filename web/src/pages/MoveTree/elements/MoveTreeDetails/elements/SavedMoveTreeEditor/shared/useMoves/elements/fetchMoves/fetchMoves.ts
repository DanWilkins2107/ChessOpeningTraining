import { movesSchema } from '../../../../../../../../../../shared/movesSchema/movesSchema';
import { supabase } from '../../../../../../../../../../supabase';
import type { SavedMoves } from '../../../SavedMoves/SavedMoves';

export async function fetchMoves(moveTreeId: string): Promise<SavedMoves> {
  const { data, error } = await supabase
    .from('move_trees')
    .select('moves, moves_version')
    .eq('id', moveTreeId)
    .single();
  if (error) throw error;
  return { moves: movesSchema.parse(data.moves), version: data.moves_version };
}
