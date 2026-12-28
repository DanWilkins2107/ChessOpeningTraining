import type { MoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';

export function treesInFolder(
  folderId: string,
  folders: MoveTreeFolder[],
  moveTrees: MoveTreeSummary[],
): MoveTreeSummary[] {
  return [
    ...moveTrees.filter(({ folder_id }) => folder_id === folderId),
    ...folders
      .filter(({ parent_id }) => parent_id === folderId)
      .flatMap(({ id }) => treesInFolder(id, folders, moveTrees)),
  ];
}
