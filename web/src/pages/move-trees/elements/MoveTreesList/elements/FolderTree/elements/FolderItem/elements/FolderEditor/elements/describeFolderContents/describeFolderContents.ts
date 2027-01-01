import type { MoveTreeFolder } from '../../../../../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import { counted } from './elements/counted/counted';
import { subfolderIdsInside } from './elements/subfolderIdsInside/subfolderIdsInside';

// Such as "2 subfolders and 1 move tree", at any depth. Empty for an empty
// folder.
export function describeFolderContents(
  id: string,
  folders: MoveTreeFolder[],
  moveTrees: MoveTreeSummary[],
) {
  const subfolders = subfolderIdsInside(id, folders);
  const inside = new Set<string | null>([id, ...subfolders]);
  const trees = moveTrees.filter(({ folder_id }) => inside.has(folder_id));

  return [
    ...counted(subfolders.length, 'subfolder'),
    ...counted(trees.length, 'move tree'),
  ].join(' and ');
}
