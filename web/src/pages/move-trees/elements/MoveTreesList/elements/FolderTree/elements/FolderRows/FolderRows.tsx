import { useState, type ReactNode } from 'react';
import type { MoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import type { FolderRowState } from '../../shared/FolderRowState/FolderRowState';
import { FolderRowsContext } from '../../shared/FolderRowsContext/FolderRowsContext';
import { keptRowIds } from './elements/keptRowIds/keptRowIds';

function indexParents(folders: MoveTreeFolder[], trees: MoveTreeSummary[]) {
  const parents = new Map<string, string | null>();
  for (const folder of folders) parents.set(folder.id, folder.parent_id);
  for (const tree of trees) parents.set(tree.id, tree.folder_id);
  return { folders, trees, parents };
}

export function FolderRows({
  folders,
  trees,
  children,
}: {
  folders: MoveTreeFolder[];
  trees: MoveTreeSummary[];
  children: ReactNode;
}) {
  const [rows, setRows] = useState<Record<string, FolderRowState>>({});
  const [index, setIndex] = useState(() => indexParents(folders, trees));
  if (folders !== index.folders || trees !== index.trees) {
    const next = indexParents(folders, trees);
    setIndex(next);
    // Moving a folder remounts its whole subtree. Reset those rows together.
    const unchanged = (id: string): boolean => {
      const parent = next.parents.get(id);
      if (parent === undefined || parent !== index.parents.get(id))
        return false;
      return parent === null || unchanged(parent);
    };
    setRows(
      Object.fromEntries(Object.entries(rows).filter(([id]) => unchanged(id))),
    );
  }
  const kept = keptRowIds(rows, index.parents);
  return (
    <FolderRowsContext value={{ rows, setRows, kept }}>
      {children}
    </FolderRowsContext>
  );
}
