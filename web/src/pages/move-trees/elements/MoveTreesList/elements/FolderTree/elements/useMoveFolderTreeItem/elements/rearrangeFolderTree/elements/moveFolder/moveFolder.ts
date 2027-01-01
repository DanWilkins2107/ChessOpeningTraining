import type { SavedMoveTrees } from '../../../../../../../../../../../../shared/SavedMoveTrees/SavedMoveTrees';
import type { MoveTreeFolder } from '../../../../../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { TreeDrop } from '../../../../../../shared/TreeDrop/TreeDrop';
import type { Rearrangement } from '../../shared/Rearrangement/Rearrangement';
import { placeItem } from '../../shared/placeItem/placeItem';

export function moveFolder(
  savedMoveTrees: SavedMoveTrees,
  id: string,
  drop: TreeDrop,
): Rearrangement | null {
  const placed = placeItem(savedMoveTrees.folders, id, drop, {
    parentOf: (folder: MoveTreeFolder) => folder.parent_id,
    reparent: (folder: MoveTreeFolder, parent_id: string | null) => ({
      ...folder,
      parent_id,
    }),
  });
  if (placed === null) return null;
  return {
    savedMoveTrees: { ...savedMoveTrees, folders: placed.items },
    parentId: drop.parentId,
    position: placed.position,
  };
}
