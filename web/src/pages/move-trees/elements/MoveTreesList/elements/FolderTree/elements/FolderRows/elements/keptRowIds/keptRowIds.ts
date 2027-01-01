import type { FolderRowState } from '../../../../shared/FolderRowState/FolderRowState';

// The rows to keep mounted in a closed folder: open folders, unfinished edits,
// and the folders above them. Siblings can unmount without losing a draft.
export function keptRowIds(
  rows: Record<string, FolderRowState>,
  parents: ReadonlyMap<string, string | null>,
) {
  const kept = new Set<string>();
  for (const [id, row] of Object.entries(rows)) {
    if (!row.expanded && !row.editing && !row.form) continue;
    let current: string | null | undefined = id;
    while (current && !kept.has(current)) {
      kept.add(current);
      current = parents.get(current);
    }
  }
  return kept;
}
