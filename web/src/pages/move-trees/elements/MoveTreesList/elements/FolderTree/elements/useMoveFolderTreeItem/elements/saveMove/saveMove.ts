import { supabase } from '../../../../../../../../../../supabase';
import type { SavedMove } from '../../shared/SavedMove/SavedMove';

export async function saveMove({ drag, parentId, position }: SavedMove) {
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
