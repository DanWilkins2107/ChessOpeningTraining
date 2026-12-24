import type { TreeDrag } from '../../../../shared/TreeDrag/TreeDrag';
import type { TreeDrop } from '../../../../shared/TreeDrop/TreeDrop';
import type { TreeRow } from '../../shared/TreeRow/TreeRow';

// Folders reorder among folders. Move trees reorder among move trees, drop into
// a folder from its row or its empty placeholder, or drop out to a top level
// that has none.
export function dropAt(
  drag: TreeDrag,
  row: TreeRow,
  upperHalf: boolean,
): TreeDrop | null {
  if (row.id === drag.id) return null;
  if (drag.kind === 'move_tree' && row.kind !== 'move_tree') {
    return { mode: 'into', targetId: row.id, parentId: folderOf(row) };
  }
  if (row.kind !== drag.kind) return null;
  return {
    mode: upperHalf ? 'before' : 'after',
    targetId: row.id,
    parentId: row.parentId,
  };
}

const folderOf = ({ kind, id }: TreeRow) => (kind === 'top_level' ? null : id);
