import type { ChosenMoveTree } from '../../../../../../shared/ChosenMoveTree/ChosenMoveTree';
import { supabase } from '../../../../../../supabase';
import { chosenMoveTreesSchema } from './elements/chosenMoveTreesSchema/chosenMoveTreesSchema';

export async function fetchMoveTrees(ids: string[]): Promise<ChosenMoveTree[]> {
  const { data, error } = await supabase.rpc('get_move_trees', { ids });
  if (error) throw error;
  return chosenMoveTreesSchema.parse(data);
}
