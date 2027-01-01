import type { FolderRowState } from '../../../../shared/FolderRowState/FolderRowState';

const isActive = ({ expanded, editing, namingForm }: FolderRowState) =>
  !!(expanded || editing || namingForm);

// The rows to keep mounted in a closed folder: open folders, unfinished edits,
// and the folders above them. Siblings can unmount without losing a draft.
export function keptRowIds(
  rowStates: Record<string, FolderRowState>,
  parentIds: ReadonlyMap<string, string | null>,
) {
  const kept = new Set<string>();
  for (const [id, row] of Object.entries(rowStates)) {
    if (!isActive(row)) continue;
    let current: string | null | undefined = id;
    while (current && !kept.has(current)) {
      kept.add(current);
      current = parentIds.get(current);
    }
  }
  return kept;
}
