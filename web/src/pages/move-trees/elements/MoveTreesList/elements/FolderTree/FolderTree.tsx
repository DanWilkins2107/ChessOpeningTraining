import { FolderTreeRowsProvider } from './elements/FolderTreeRowsProvider/FolderTreeRowsProvider';
import { useTreeRows } from '../../../../../../shared/useTreeRows/useTreeRows';
import { useState, type ReactNode } from 'react';
import { ErrorMessage } from '../../../../../../shared/ErrorMessage/ErrorMessage';
import { FolderItem } from './elements/FolderItem/FolderItem';
import { MoveTreeItem } from './shared/MoveTreeItem/MoveTreeItem';
import { MoveTreesCard } from '../../../../../../shared/MoveTreesCard/MoveTreesCard';
import { TopLevelDrop } from './elements/TopLevelDrop/TopLevelDrop';
import { TreeList } from '../../../../../../shared/TreeList/TreeList';
import { TreeDragProvider } from './elements/TreeDragProvider/TreeDragProvider';
import { useFlip } from './elements/useFlip/useFlip';
import { useMoveFolderTreeItem } from './elements/useMoveFolderTreeItem/useMoveFolderTreeItem';
import { useSavedMoveTrees } from '../../../../../../shared/useSavedMoveTrees/useSavedMoveTrees';

export function FolderTree({ children }: { children: ReactNode }) {
  const savedMoveTrees = useSavedMoveTrees();
  const noteRows = useFlip(savedMoveTrees.folders, savedMoveTrees.move_trees);
  const { move, error } = useMoveFolderTreeItem(noteRows);
  const folders = savedMoveTrees.folders.filter(
    (folder) => folder.parent_id === null,
  );
  const moveTrees = savedMoveTrees.move_trees.filter(
    (moveTree) => moveTree.folder_id === null,
  );

  const [initialIds] = useState(
    () => new Set(savedMoveTrees.move_trees.map(({ id }) => id)),
  );
  // Kept here because closing a folder unmounts its subfolders.
  const [limits, setLimits] = useState<Record<string, number>>({});
  const treeRows = useTreeRows(
    moveTrees,
    (moveTree) => (
      <MoveTreeItem
        key={moveTree.id}
        moveTree={moveTree}
        refetch={savedMoveTrees.refetch}
      />
    ),
    { initialIds },
  );

  return (
    <>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <MoveTreesCard>
        <FolderTreeRowsProvider
          folders={savedMoveTrees.folders}
          trees={savedMoveTrees.move_trees}
        >
          <TreeDragProvider onDrop={move}>
            <TreeList>
              {children}
              {folders.map((folder) => (
                <FolderItem
                  batches={{ initialIds, limits, setLimits }}
                  key={folder.id}
                  folder={folder}
                  folders={savedMoveTrees.folders}
                  moveTrees={savedMoveTrees.move_trees}
                  refetch={savedMoveTrees.refetch}
                />
              ))}
              {treeRows}
              {moveTrees.length === 0 && <TopLevelDrop />}
            </TreeList>
          </TreeDragProvider>
        </FolderTreeRowsProvider>
      </MoveTreesCard>
    </>
  );
}
