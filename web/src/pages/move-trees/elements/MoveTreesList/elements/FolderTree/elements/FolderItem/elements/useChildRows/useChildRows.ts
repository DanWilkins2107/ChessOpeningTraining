import { useKeepRow } from '../../../../shared/useKeepRow/useKeepRow';
import type { KeepRows } from '../../../../shared/KeepRows/KeepRows';
import type { MoveTreeFolder } from '../../../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import { useState } from 'react';

export function useChildRows({
  id,
  folders,
  moveTrees,
  showRows,
  keepRows,
  active,
}: {
  folders: MoveTreeFolder[];
  moveTrees: MoveTreeSummary[];
  keepRows?: KeepRows;
  id: string;
  showRows: boolean;
  active: boolean;
}) {
  const [kept, setKept] = useState<string[]>([]);
  useKeepRow(id, active || kept.length > 0, keepRows);
  if (!showRows && kept.length === 0)
    return { subfolders: [], trees: [], setKept };
  const include = (childId: string) => showRows || kept.includes(childId);
  const subfolders = folders.filter(
    (folder) => folder.parent_id === id && include(folder.id),
  );
  const trees = moveTrees.filter(
    (tree) => tree.folder_id === id && include(tree.id),
  );
  return { subfolders, trees, setKept };
}
