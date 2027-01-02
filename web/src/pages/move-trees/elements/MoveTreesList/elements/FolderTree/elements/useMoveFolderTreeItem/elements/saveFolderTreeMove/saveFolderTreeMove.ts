import { supabase } from '../../../../../../../../../../supabase';
import type { FolderTreeMoveToSave } from '../../shared/FolderTreeMoveToSave/FolderTreeMoveToSave';

export async function saveFolderTreeMove({
  drag,
  parentId,
  position,
}: FolderTreeMoveToSave) {
  // as-reason: null means the top level, but the generated types never mark a
  // function's arguments nullable.
  const parent = parentId as string;
  const { error } =
    drag.kind === 'folder'
      ? await supabase.rpc('move_folder', {
          id: drag.id,
          parent_id: parent,
          position,
        })
      : await supabase.rpc('move_move_tree', {
          id: drag.id,
          folder_id: parent,
          position,
        });
  if (error) throw error;
}
