import { useKeepRow } from '../../../../shared/useKeepRow/useKeepRow';
import type { SetKeptRowIds } from '../../../../shared/SetKeptRowIds/SetKeptRowIds';
import type { MoveTreeFolder } from '../../../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import { useState } from 'react';

export function useChildRows({
  id,
  folders,
  moveTrees,
  showRows,
  setKeptRowIds,
  folderNeedsMount,
}: {
  folders: MoveTreeFolder[];
  moveTrees: MoveTreeSummary[];
  setKeptRowIds?: SetKeptRowIds;
  id: string;
  showRows: boolean;
  folderNeedsMount: boolean;
}) {
  const [keptChildIds, setKeptChildIds] = useState<string[]>([]);
  useKeepRow(id, folderNeedsMount || keptChildIds.length > 0, setKeptRowIds);
  if (!showRows && keptChildIds.length === 0)
    return { subfolders: [], trees: [], setKeptChildIds };
  const include = (childId: string) =>
    showRows || keptChildIds.includes(childId);
  const subfolders = folders.filter(
    (folder) => folder.parent_id === id && include(folder.id),
  );
  const trees = moveTrees.filter(
    (tree) => tree.folder_id === id && include(tree.id),
  );
  return { subfolders, trees, setKeptChildIds };
}
