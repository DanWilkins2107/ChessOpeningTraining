import type { MoveTreeFolder } from '../../../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';

export function childRows({
  id,
  folders,
  moveTrees,
  showRows,
  keptIds,
}: {
  folders: MoveTreeFolder[];
  moveTrees: MoveTreeSummary[];
  id: string;
  showRows: boolean;
  keptIds: ReadonlySet<string>;
}) {
  const include = (childId: string) => showRows || keptIds.has(childId);
  const subfolders = folders.filter(
    (folder) => folder.parent_id === id && include(folder.id),
  );
  const trees = moveTrees.filter(
    (tree) => tree.folder_id === id && include(tree.id),
  );
  return { subfolders, trees };
}
