import type { RepertoireFolder } from '../../../../../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';

// The folder's move trees, including those in the folders inside it.
export function treesInFolder(
  folderId: string,
  folders: RepertoireFolder[],
  moveTrees: RepertoireMoveTree[],
): RepertoireMoveTree[] {
  return [
    ...moveTrees.filter(({ folder_id }) => folder_id === folderId),
    ...folders
      .filter(({ parent_id }) => parent_id === folderId)
      .flatMap(({ id }) => treesInFolder(id, folders, moveTrees)),
  ];
}
