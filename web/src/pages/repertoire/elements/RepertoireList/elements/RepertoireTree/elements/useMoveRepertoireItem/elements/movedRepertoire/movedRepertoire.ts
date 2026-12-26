import type { Repertoire } from '../../../../../../../../../../shared/Repertoire/Repertoire';
import type { RepertoireFolder } from '../../../../../../../../../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';
import type { TreeDrag } from '../../../../shared/TreeDrag/TreeDrag';
import type { TreeDrop } from '../../../../shared/TreeDrop/TreeDrop';
import { placeItem } from './elements/placeItem/placeItem';

type RepertoireMove = {
  repertoire: Repertoire;
  parentId: string | null;
  position: number;
};

const folderParentage = {
  parentOf: (folder: RepertoireFolder) => folder.parent_id,
  reparent: (folder: RepertoireFolder, parent_id: string | null) => ({
    ...folder,
    parent_id,
  }),
};

const moveTreeParentage = {
  parentOf: (moveTree: RepertoireMoveTree) => moveTree.folder_id,
  reparent: (moveTree: RepertoireMoveTree, folder_id: string | null) => ({
    ...moveTree,
    folder_id,
  }),
};

export function movedRepertoire(
  repertoire: Repertoire,
  drag: TreeDrag,
  drop: TreeDrop,
): RepertoireMove | null {
  return drag.kind === 'folder'
    ? moveFolder(repertoire, drag.id, drop)
    : moveMoveTree(repertoire, drag.id, drop);
}

function moveFolder(
  repertoire: Repertoire,
  id: string,
  drop: TreeDrop,
): RepertoireMove | null {
  const placed = placeItem(repertoire.folders, id, drop, folderParentage);
  if (placed === null) return null;
  return {
    repertoire: { ...repertoire, folders: placed.items },
    parentId: drop.parentId,
    position: placed.position,
  };
}

function moveMoveTree(
  repertoire: Repertoire,
  id: string,
  drop: TreeDrop,
): RepertoireMove | null {
  const placed = placeItem(repertoire.move_trees, id, drop, moveTreeParentage);
  if (placed === null) return null;
  return {
    repertoire: { ...repertoire, move_trees: placed.items },
    parentId: drop.parentId,
    position: placed.position,
  };
}
