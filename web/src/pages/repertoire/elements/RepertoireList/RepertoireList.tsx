import { CreateFolderForm } from '../CreateFolderForm/CreateFolderForm';
import { EmptyRepertoire } from '../EmptyRepertoire/EmptyRepertoire';
import { FolderItem } from '../FolderItem/FolderItem';
import { MoveTreeItem } from '../MoveTreeItem/MoveTreeItem';
import { NewFolderIcon } from '../NewFolderIcon/NewFolderIcon';
import { RepertoireAction } from '../RepertoireAction/RepertoireAction';
import { RepertoireCard } from '../RepertoireCard/RepertoireCard';
import { RepertoireHeader } from '../RepertoireHeader/RepertoireHeader';
import { useNamingRow } from '../useNamingRow/useNamingRow';
import { useRepertoire } from '../useRepertoire/useRepertoire';
import './RepertoireList.css';

export function RepertoireList() {
  const repertoire = useRepertoire();
  const { naming, closed, toggle, close } = useNamingRow();
  const folders = repertoire.folders.filter(
    (folder) => folder.parent_id === null,
  );
  const moveTrees = repertoire.move_trees.filter(
    (moveTree) => moveTree.folder_id === null,
  );
  const empty = folders.length === 0 && moveTrees.length === 0;

  async function folderCreated() {
    await repertoire.refetch();
    close('folder');
  }

  if (empty && !naming) {
    return (
      <>
        <RepertoireHeader />
        <EmptyRepertoire
          onCreateFolder={() => toggle('folder')}
          focusCreate={closed === 'folder'}
        />
      </>
    );
  }

  return (
    <>
      <RepertoireHeader>
        {!empty && (
          <RepertoireAction
            label="New folder"
            expanded={naming === 'folder'}
            focus={closed === 'folder'}
            onClick={() => toggle('folder')}
          >
            <NewFolderIcon />
          </RepertoireAction>
        )}
      </RepertoireHeader>
      <RepertoireCard>
        <ul className="repertoire-list">
          {naming && (
            <li>
              <CreateFolderForm
                parentId={null}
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
