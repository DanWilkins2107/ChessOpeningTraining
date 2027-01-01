import type { MoveTreeFolder } from '../../../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';

export function childRows({
  id,
  folders,
  moveTrees,
  showRows,
  kept,
}: {
  folders: MoveTreeFolder[];
  moveTrees: MoveTreeSummary[];
  id: string;
  showRows: boolean;
  kept: ReadonlySet<string>;
}) {
  const include = (childId: string) => showRows || kept.has(childId);
  const subfolders = folders.filter(
    (folder) => folder.parent_id === id && include(folder.id),
  );
  const trees = moveTrees.filter(
    (tree) => tree.folder_id === id && include(tree.id),
  );
  return { subfolders, trees };
}
