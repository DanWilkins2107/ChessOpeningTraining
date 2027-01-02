import type { SavedMoveTrees } from '../../../../../../../../../../../../shared/SavedMoveTrees/SavedMoveTrees';
import type { MoveTreeSummary } from '../../../../../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import type { TreeDrop } from '../../../../../../shared/TreeDrop/TreeDrop';
import type { Rearrangement } from '../../shared/Rearrangement/Rearrangement';
import { placeItem } from '../../shared/placeItem/placeItem';

export function moveMoveTree(
  savedMoveTrees: SavedMoveTrees,
  id: string,
  drop: TreeDrop,
): Rearrangement | null {
  const placed = placeItem(savedMoveTrees.move_trees, id, drop, {
    parentOf: (moveTree: MoveTreeSummary) => moveTree.folder_id,
    reparent: (moveTree: MoveTreeSummary, folder_id: string | null) => ({
      ...moveTree,
      folder_id,
    }),
  });
  if (placed === null) return null;
  return {
    savedMoveTrees: { ...savedMoveTrees, move_trees: placed.items },
    parentId: drop.parentId,
    position: placed.position,
  };
}
