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
  const placed =
    drag.kind === 'folder'
      ? rebuilt(
          placeItem(repertoire.folders, drag.id, drop, folderParentage),
          (folders) => ({ ...repertoire, folders }),
        )
      : rebuilt(
          placeItem(repertoire.move_trees, drag.id, drop, moveTreeParentage),
          (move_trees) => ({ ...repertoire, move_trees }),
        );
  return placed && { ...placed, parentId: drop.parentId };
}

function rebuilt<T>(
  placed: { items: T[]; position: number } | null,
  rebuild: (items: T[]) => Repertoire,
) {
  return (
    placed && { repertoire: rebuild(placed.items), position: placed.position }
  );
}
