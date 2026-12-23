import type { ReactNode } from 'react';
import { ErrorMessage } from '../../../../shared/ErrorMessage/ErrorMessage';
import { FolderItem } from '../FolderItem/FolderItem';
import { MoveTreeItem } from '../MoveTreeItem/MoveTreeItem';
import { RepertoireCard } from '../RepertoireCard/RepertoireCard';
import { TopLevelDrop } from '../TopLevelDrop/TopLevelDrop';
import { TreeDragProvider } from '../TreeDragProvider/TreeDragProvider';
import { useFlip } from '../useFlip/useFlip';
import { useMoveRepertoireItem } from '../useMoveRepertoireItem/useMoveRepertoireItem';
import { useRepertoire } from '../useRepertoire/useRepertoire';
import './RepertoireTree.css';

// The folders, then the top level's move trees, each draggable. children is a
// row to show above them.
export function RepertoireTree({ children }: { children: ReactNode }) {
  const repertoire = useRepertoire();
  const noteRows = useFlip(repertoire.folders, repertoire.move_trees);
  const { move, error } = useMoveRepertoireItem(noteRows);
  const folders = repertoire.folders.filter(
    (folder) => folder.parent_id === null,
  );
  const moveTrees = repertoire.move_trees.filter(
    (moveTree) => moveTree.folder_id === null,
  );

  return (
    <>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <RepertoireCard>
        <TreeDragProvider onDrop={move}>
          <ul className="repertoire-tree">
            {children}
            {folders.map((folder) => (
              <FolderItem
                key={folder.id}
                folder={folder}
                moveTrees={repertoire.move_trees.filter(
                  (moveTree) => moveTree.folder_id === folder.id,
                )}
              />
            ))}
            {moveTrees.map((moveTree) => (
              <MoveTreeItem key={moveTree.id} moveTree={moveTree} />
            ))}
            {moveTrees.length === 0 && <TopLevelDrop />}
          </ul>
        </TreeDragProvider>
      </RepertoireCard>
    </>
  );
}
