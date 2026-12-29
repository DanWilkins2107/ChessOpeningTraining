import { insertMoveTree } from '../../../../../../../../shared/insertMoveTree/insertMoveTree';
import { readyMadeMoveTree } from '../../../../../../../../shared/readyMadeMoveTree/readyMadeMoveTree';
import { supabase } from '../../../../../../../../supabase';

async function hasMoveTreeNamed(name: string) {
  const { data, error } = await supabase
    .from('move_trees')
    .select('id')
    .eq('name', name)
    .limit(1);
  if (error) throw error;
  return data.length > 0;
}

// The lock makes a second tab wait, then find the pick already cleared.
export const addPickedMoveTree = () =>
  navigator.locks.request('add-picked-move-tree', async () => {
    // The stored session can be out of date, so ask the server for the pick.
    const { data } = await supabase.auth.getUser();
    const tree = readyMadeMoveTree(
      data.user?.user_metadata.picked_move_tree_id,
    );
    if (!tree) return;

    // It's already there if an earlier load added it but couldn't clear the pick.
    if (!(await hasMoveTreeNamed(tree.name)))
      await insertMoveTree({ ...tree, folderId: null });
    await supabase.auth.updateUser({ data: { picked_move_tree_id: null } });
  });
