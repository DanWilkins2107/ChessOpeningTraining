import { supabase } from '../../../../supabase';
import type { SavedMoveTrees } from '../../../SavedMoveTrees/SavedMoveTrees';
import { savedMoveTreesSchema } from './elements/savedMoveTreesSchema/savedMoveTreesSchema';

export async function fetchSavedMoveTrees(): Promise<SavedMoveTrees> {
  const { data, error } = await supabase.rpc('get_repertoire');
  if (error) throw error;
  return savedMoveTreesSchema.parse(data);
}
