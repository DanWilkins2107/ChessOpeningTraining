import type { SavedMoveTrees } from '../../../../../../../../../../shared/SavedMoveTrees/SavedMoveTrees';
import type { MoveTreeFolder } from '../../../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import type { TreeDrag } from '../../../../shared/TreeDrag/TreeDrag';
import type { TreeDrop } from '../../../../shared/TreeDrop/TreeDrop';
import { placeItem } from './elements/placeItem/placeItem';

type Rearrangement = {
  savedMoveTrees: SavedMoveTrees;
  parentId: string | null;
  position: number;
};

const folderParentage = {
  parentOf: (folder: MoveTreeFolder) => folder.parent_id,
  reparent: (folder: MoveTreeFolder, parent_id: string | null) => ({
    ...folder,
    parent_id,
  }),
};

const moveTreeParentage = {
  parentOf: (moveTree: MoveTreeSummary) => moveTree.folder_id,
  reparent: (moveTree: MoveTreeSummary, folder_id: string | null) => ({
    ...moveTree,
    folder_id,
  }),
};

export function rearrangedMoveTrees(
  savedMoveTrees: SavedMoveTrees,
  drag: TreeDrag,
  drop: TreeDrop,
): Rearrangement | null {
  return drag.kind === 'folder'
    ? moveFolder(savedMoveTrees, drag.id, drop)
    : moveMoveTree(savedMoveTrees, drag.id, drop);
}

function moveFolder(
  savedMoveTrees: SavedMoveTrees,
  id: string,
  drop: TreeDrop,
): Rearrangement | null {
  const placed = placeItem(savedMoveTrees.folders, id, drop, folderParentage);
  if (placed === null) return null;
  return {
    savedMoveTrees: { ...savedMoveTrees, folders: placed.items },
    parentId: drop.parentId,
    position: placed.position,
  };
}

function moveMoveTree(
  savedMoveTrees: SavedMoveTrees,
  id: string,
  drop: TreeDrop,
): Rearrangement | null {
  const placed = placeItem(
    savedMoveTrees.move_trees,
    id,
    drop,
    moveTreeParentage,
  );
  if (placed === null) return null;
  return {
    savedMoveTrees: { ...savedMoveTrees, move_trees: placed.items },
    parentId: drop.parentId,
    position: placed.position,
  };
}
