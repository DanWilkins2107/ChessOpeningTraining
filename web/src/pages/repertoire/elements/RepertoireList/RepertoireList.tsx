import { CreateFolderForm } from '../CreateFolderForm/CreateFolderForm';
import { CreateMoveTreeForm } from '../CreateMoveTreeForm/CreateMoveTreeForm';
import { EmptyRepertoire } from '../EmptyRepertoire/EmptyRepertoire';
import { FolderItem } from '../FolderItem/FolderItem';
import { MoveTreeItem } from '../MoveTreeItem/MoveTreeItem';
import { RepertoireActions } from '../RepertoireActions/RepertoireActions';
import { RepertoireCard } from '../RepertoireCard/RepertoireCard';
import { useNamingRow } from '../useNamingRow/useNamingRow';
import { useRepertoire } from '../useRepertoire/useRepertoire';
import './RepertoireList.css';

export function RepertoireList() {
  const repertoire = useRepertoire();
  const {
    naming: namingFolder,
    closed: folderClosed,
    opener: folderOpener,
    toggle: toggleFolder,
    close: closeFolder,
    dismiss: dismissFolder,
  } = useNamingRow();
  const {
    naming: namingMoveTree,
    closed: moveTreeClosed,
    opener: moveTreeOpener,
    toggle: toggleMoveTree,
    close: closeMoveTree,
    dismiss: dismissMoveTree,
  } = useNamingRow();
  const folders = repertoire.folders.filter(
    (folder) => folder.parent_id === null,
  );
  const moveTrees = repertoire.move_trees.filter(
    (moveTree) => moveTree.folder_id === null,
  );
  const empty = folders.length === 0 && moveTrees.length === 0;

  // Only one naming row is open at a time.
  function pressMoveTree() {
    dismissFolder();
    toggleMoveTree();
  }

  function pressFolder() {
    dismissMoveTree();
    toggleFolder();
  }

  async function folderCreated() {
    await repertoire.refetch();
    closeFolder();
  }

  async function moveTreeCreated() {
    await repertoire.refetch();
    closeMoveTree();
  }

  if (empty && !namingFolder && !namingMoveTree) {
    return (
      <EmptyRepertoire
        onCreateMoveTree={pressMoveTree}
        onCreateFolder={pressFolder}
        focusCreateMoveTree={moveTreeClosed}
        focusCreateFolder={folderClosed}
      />
    );
  }

  return (
    <>
      {!empty && (
        <RepertoireActions
          namingMoveTree={namingMoveTree}
          namingFolder={namingFolder}
          moveTreeOpener={moveTreeOpener}
          folderOpener={folderOpener}
          onMoveTree={pressMoveTree}
          onFolder={pressFolder}
        />
      )}
      <RepertoireCard>
        <ul className="repertoire-list">
          {namingMoveTree && (
            <li>
              <CreateMoveTreeForm
                folderId={null}
                onCreated={moveTreeCreated}
                onCancel={closeMoveTree}
              />
            </li>
          )}
          {namingFolder && (
            <li>
              <CreateFolderForm
                onCreated={folderCreated}
                onCancel={closeFolder}
              />
            </li>
          )}
          {folders.map((folder) => (
            <FolderItem key={folder.id} folder={folder} />
          ))}
          {moveTrees.map((moveTree) => (
            <MoveTreeItem key={moveTree.id} moveTree={moveTree} />
          ))}
        </ul>
      </RepertoireCard>
    </>
  );
}
