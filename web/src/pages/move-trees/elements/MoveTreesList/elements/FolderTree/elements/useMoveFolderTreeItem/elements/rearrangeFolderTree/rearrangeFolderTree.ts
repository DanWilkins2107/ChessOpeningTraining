import type { SavedMoveTrees } from '../../../../../../../../../../shared/SavedMoveTrees/SavedMoveTrees';
import type { TreeDrag } from '../../../../shared/TreeDrag/TreeDrag';
import type { TreeDrop } from '../../../../shared/TreeDrop/TreeDrop';
import { moveFolder } from './elements/moveFolder/moveFolder';
import { moveMoveTree } from './elements/moveMoveTree/moveMoveTree';
import type { Rearrangement } from './shared/Rearrangement/Rearrangement';

export function rearrangeFolderTree(
  savedMoveTrees: SavedMoveTrees,
  drag: TreeDrag,
  drop: TreeDrop,
): Rearrangement | null {
  return drag.kind === 'folder'
    ? moveFolder(savedMoveTrees, drag.id, drop)
    : moveMoveTree(savedMoveTrees, drag.id, drop);
}
