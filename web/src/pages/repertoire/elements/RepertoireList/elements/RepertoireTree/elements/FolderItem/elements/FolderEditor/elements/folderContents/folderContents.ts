import type { RepertoireFolder } from '../../../../../../../../../../../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../../../../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';

const idsInside = (id: string, folders: RepertoireFolder[]): string[] =>
  folders
    .filter((folder) => folder.parent_id === id)
    .flatMap((folder) => [folder.id, ...idsInside(folder.id, folders)]);

const counted = (amount: number, noun: string) =>
  amount === 0 ? [] : [`${amount} ${noun}${amount === 1 ? '' : 's'}`];

// Such as "2 subfolders and 1 move tree", at any depth. Empty for an empty
// folder.
export function folderContents(
  id: string,
  folders: RepertoireFolder[],
  moveTrees: RepertoireMoveTree[],
) {
  const subfolders = idsInside(id, folders);
  const inside = new Set<string | null>([id, ...subfolders]);
  const trees = moveTrees.filter(({ folder_id }) => inside.has(folder_id));

  return [
    ...counted(subfolders.length, 'subfolder'),
    ...counted(trees.length, 'move tree'),
  ].join(' and ');
}
