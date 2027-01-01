import { useState, type ReactNode } from 'react';
import type { MoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import type { FolderRowState } from '../../shared/FolderRowState/FolderRowState';
import { FolderRowsContext } from '../../shared/FolderRowsContext/FolderRowsContext';
import { keptRowIds } from './elements/keptRowIds/keptRowIds';

function indexParents(folders: MoveTreeFolder[], trees: MoveTreeSummary[]) {
  const parentIds = new Map<string, string | null>();
  for (const folder of folders) parentIds.set(folder.id, folder.parent_id);
  for (const tree of trees) parentIds.set(tree.id, tree.folder_id);
  return { folders, trees, parentIds };
}

export function FolderRowsProvider({
  folders,
  trees,
  children,
}: {
  folders: MoveTreeFolder[];
  trees: MoveTreeSummary[];
  children: ReactNode;
}) {
  const [rowStates, setRowStates] = useState<Record<string, FolderRowState>>(
    {},
  );
  const [parentIndex, setParentIndex] = useState(() =>
    indexParents(folders, trees),
  );
  if (folders !== parentIndex.folders || trees !== parentIndex.trees) {
    const nextParentIndex = indexParents(folders, trees);
    setParentIndex(nextParentIndex);
    // Moving a folder remounts its whole subtree. Reset those rows together.
    const hasSameAncestors = (id: string): boolean => {
      const parent = nextParentIndex.parentIds.get(id);
      if (parent === undefined || parent !== parentIndex.parentIds.get(id))
        return false;
      return parent === null || hasSameAncestors(parent);
    };
    setRowStates(
      Object.fromEntries(
        Object.entries(rowStates).filter(([id]) => hasSameAncestors(id)),
      ),
    );
  }
  const keptIds = keptRowIds(rowStates, parentIndex.parentIds);
  return (
    <FolderRowsContext value={{ rowStates, setRowStates, keptIds }}>
      {children}
    </FolderRowsContext>
  );
}
