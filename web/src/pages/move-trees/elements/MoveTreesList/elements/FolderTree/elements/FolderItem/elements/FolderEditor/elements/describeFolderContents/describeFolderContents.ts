import type { MoveTreeFolder } from '../../../../../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';

const subfolderIdsInside = (id: string, folders: MoveTreeFolder[]): string[] =>
  folders
    .filter((folder) => folder.parent_id === id)
    .flatMap((folder) => [
      folder.id,
      ...subfolderIdsInside(folder.id, folders),
    ]);

const counted = (amount: number, noun: string) =>
  amount === 0 ? [] : [`${amount} ${noun}${amount === 1 ? '' : 's'}`];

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
