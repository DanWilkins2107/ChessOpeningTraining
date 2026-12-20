import type { ReactNode } from 'react';
import { EmptyFolder } from '../EmptyFolder/EmptyFolder';
import { FolderItem } from '../FolderItem/FolderItem';
import { MoveTreeItem } from '../MoveTreeItem/MoveTreeItem';
import type { RepertoireFolder } from '../RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import './FolderChildren.css';

export function FolderChildren({
  id,
  folderId,
  folders,
  moveTrees,
  naming,
}: {
  id: string;
  folderId: string;
  folders: RepertoireFolder[];
  moveTrees: RepertoireMoveTree[];
  naming?: ReactNode;
}) {
  const subfolders = folders.filter((folder) => folder.parent_id === folderId);
  const trees = moveTrees.filter((tree) => tree.folder_id === folderId);
  return (
    <ul id={id} className="folder-children">
      {naming}
      {subfolders.length === 0 && trees.length === 0 && !naming && (
        <EmptyFolder />
      )}
      {subfolders.map((folder) => (
        <FolderItem
          key={folder.id}
          folder={folder}
          folders={folders}
          moveTrees={moveTrees}
        />
      ))}
      {trees.map((moveTree) => (
        <MoveTreeItem key={moveTree.id} moveTree={moveTree} />
      ))}
    </ul>
  );
}
