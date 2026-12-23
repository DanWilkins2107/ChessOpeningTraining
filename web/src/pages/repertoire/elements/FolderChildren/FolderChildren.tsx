import { EmptyFolder } from '../EmptyFolder/EmptyFolder';
import { MoveTreeItem } from '../MoveTreeItem/MoveTreeItem';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import './FolderChildren.css';

export function FolderChildren({
  id,
  folderId,
  moveTrees,
}: {
  id: string;
  folderId: string;
  moveTrees: RepertoireMoveTree[];
}) {
  return (
    <ul id={id} className="folder-children">
      {moveTrees.length === 0 ? (
        <EmptyFolder folderId={folderId} />
      ) : (
        moveTrees.map((moveTree) => (
          <MoveTreeItem key={moveTree.id} moveTree={moveTree} />
        ))
      )}
    </ul>
  );
}
