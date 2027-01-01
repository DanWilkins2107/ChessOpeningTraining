import type { MoveTreeFolder } from '../../../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';

export function indexParents(
  folders: MoveTreeFolder[],
  trees: MoveTreeSummary[],
) {
  const parentIds = new Map<string, string | null>();
  for (const folder of folders) parentIds.set(folder.id, folder.parent_id);
  for (const tree of trees) parentIds.set(tree.id, tree.folder_id);
  return { folders, trees, parentIds };
}
