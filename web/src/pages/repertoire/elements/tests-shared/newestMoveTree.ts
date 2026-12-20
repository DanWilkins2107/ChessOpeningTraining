import { supabase } from '../../../../supabase';

export const newestMoveTree = async () =>
  (
    await supabase
      .from('move_trees')
      .select('folder_id, name, side')
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
  ).data;
