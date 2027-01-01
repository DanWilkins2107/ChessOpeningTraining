import type { MoveTreeFolder } from '../../../../../../../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';

export const subfolderIdsInside = (
  id: string,
  folders: MoveTreeFolder[],
): string[] =>
  folders
    .filter((folder) => folder.parent_id === id)
    .flatMap((folder) => [
      folder.id,
      ...subfolderIdsInside(folder.id, folders),
    ]);
