import type { ReactNode } from 'react';
import { ErrorMessage } from '../../../../../../shared/ErrorMessage/ErrorMessage';
import { FolderItem } from './elements/FolderItem/FolderItem';
import { MoveTreeItem } from './shared/MoveTreeItem/MoveTreeItem';
import { RepertoireCard } from '../../../../../../shared/RepertoireCard/RepertoireCard';
import { TopLevelDrop } from './elements/TopLevelDrop/TopLevelDrop';
import { TreeList } from '../../../../../../shared/TreeList/TreeList';
import { TreeDragProvider } from './elements/TreeDragProvider/TreeDragProvider';
import { useFlip } from './elements/useFlip/useFlip';
import { useMoveRepertoireItem } from './elements/useMoveRepertoireItem/useMoveRepertoireItem';
import { useRepertoire } from '../../shared/useRepertoire/useRepertoire';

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
          <TreeList>
            {children}
            {folders.map((folder) => (
              <FolderItem
                key={folder.id}
                folder={folder}
                folders={repertoire.folders}
                moveTrees={repertoire.move_trees}
                refetch={repertoire.refetch}
              />
            ))}
            {moveTrees.map((moveTree) => (
              <MoveTreeItem
                key={moveTree.id}
                moveTree={moveTree}
                refetch={repertoire.refetch}
              />
            ))}
            {moveTrees.length === 0 && <TopLevelDrop />}
          </TreeList>
        </TreeDragProvider>
      </RepertoireCard>
    </>
  );
}
