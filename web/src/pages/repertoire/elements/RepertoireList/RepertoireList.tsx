import { CreateFolderForm } from '../CreateFolderForm/CreateFolderForm';
import { CreateMoveTreeForm } from '../CreateMoveTreeForm/CreateMoveTreeForm';
import { EmptyRepertoire } from '../EmptyRepertoire/EmptyRepertoire';
import { FolderItem } from '../FolderItem/FolderItem';
import { MoveTreeItem } from '../MoveTreeItem/MoveTreeItem';
import { NewFolderIcon } from '../NewFolderIcon/NewFolderIcon';
import { NewMoveTreeIcon } from '../NewMoveTreeIcon/NewMoveTreeIcon';
import { RepertoireCard } from '../RepertoireCard/RepertoireCard';
import { RepertoireHeader } from '../RepertoireHeader/RepertoireHeader';
import { RepertoireHeaderButton } from '../RepertoireHeaderButton/RepertoireHeaderButton';
import { useNamingRow } from '../useNamingRow/useNamingRow';
import { useRepertoire } from '../useRepertoire/useRepertoire';
import './RepertoireList.css';

export function RepertoireList() {
  const repertoire = useRepertoire();
  const { naming, closed, moveTreeOpener, folderOpener, toggle, close } =
    useNamingRow();
  const folders = repertoire.folders.filter(
    (folder) => folder.parent_id === null,
  );
  const moveTrees = repertoire.move_trees.filter(
    (moveTree) => moveTree.folder_id === null,
  );
  const empty = folders.length === 0 && moveTrees.length === 0;

  async function moveTreeCreated() {
    await repertoire.refetch();
    close('moveTree');
  }

  async function folderCreated() {
    await repertoire.refetch();
    close('folder');
  }

  if (empty && naming === null) {
    return (
      <>
        <RepertoireHeader />
        <EmptyRepertoire
          onCreateMoveTree={() => toggle('moveTree')}
          onCreateFolder={() => toggle('folder')}
          focusCreateMoveTree={closed === 'moveTree'}
          focusCreateFolder={closed === 'folder'}
        />
      </>
    );
  }

  return (
    <>
      <RepertoireHeader>
        {!empty && (
          <>
            <RepertoireHeaderButton
              label="New move tree"
              expanded={naming === 'moveTree'}
              ref={moveTreeOpener}
              onClick={() => toggle('moveTree')}
            >
              <NewMoveTreeIcon />
            </RepertoireHeaderButton>
            <RepertoireHeaderButton
              label="New folder"
              expanded={naming === 'folder'}
              ref={folderOpener}
              onClick={() => toggle('folder')}
            >
              <NewFolderIcon />
            </RepertoireHeaderButton>
          </>
        )}
      </RepertoireHeader>
      <RepertoireCard>
        <ul className="repertoire-list">
          {naming === 'moveTree' && (
            <li>
              <CreateMoveTreeForm
                folderId={null}
                onCreated={moveTreeCreated}
                onCancel={() => close('moveTree')}
              />
            </li>
          )}
          {naming === 'folder' && (
            <li>
              <CreateFolderForm
                onCreated={folderCreated}
                onCancel={() => close('folder')}
              />
            </li>
          )}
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
        </ul>
      </RepertoireCard>
    </>
  );
}
