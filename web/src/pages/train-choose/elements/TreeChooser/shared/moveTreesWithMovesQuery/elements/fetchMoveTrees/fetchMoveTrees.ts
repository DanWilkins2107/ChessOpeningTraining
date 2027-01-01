import type { ChosenMoveTree } from '../../../../../../../../shared/ChosenMoveTree/ChosenMoveTree';
import { supabase } from '../../../../../../../../supabase';
import { moveTreesSchema } from './elements/moveTreesSchema/moveTreesSchema';

// Not get_move_trees, which leaves out the start FEN the moves are played from.
export async function fetchMoveTrees(): Promise<ChosenMoveTree[]> {
  const { data, error } = await supabase
    .from('move_trees')
    .select('id, side, moves, startFen:start_fen');
  if (error) throw error;
  return moveTreesSchema.parse(data);
}
