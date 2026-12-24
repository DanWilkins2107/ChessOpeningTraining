import { CreateFolderForm } from './elements/CreateFolderForm/CreateFolderForm';
import { EmptyRepertoire } from './elements/EmptyRepertoire/EmptyRepertoire';
import { FolderItem } from './elements/FolderItem/FolderItem';
import { MoveTreeItem } from './shared/MoveTreeItem/MoveTreeItem';
import { NewFolderIcon } from './elements/NewFolderIcon/NewFolderIcon';
import { RepertoireCard } from '../../shared/RepertoireCard/RepertoireCard';
import { RepertoireHeader } from '../../shared/RepertoireHeader/RepertoireHeader';
import { useNamingRow } from './elements/useNamingRow/useNamingRow';
import { useRepertoire } from './elements/useRepertoire/useRepertoire';
import './RepertoireList.css';

export function RepertoireList() {
  const repertoire = useRepertoire();
  const { naming, closed, opener, open, toggle, close } = useNamingRow();
  const folders = repertoire.folders.filter(
    (folder) => folder.parent_id === null,
  );
  const moveTrees = repertoire.move_trees.filter(
    (moveTree) => moveTree.folder_id === null,
  );
  const empty = folders.length === 0 && moveTrees.length === 0;

  async function folderCreated() {
    await repertoire.refetch();
    close();
  }

  if (empty && !naming) {
    return (
      <>
        <RepertoireHeader />
        <EmptyRepertoire onCreateFolder={open} focusCreate={closed} />
      </>
    );
  }

  return (
    <>
      <RepertoireHeader>
        {!empty && (
          <button
            type="button"
            ref={opener}
            className="repertoire-list-new-folder"
            aria-label="New folder"
            title="New folder"
            aria-expanded={naming}
            onClick={toggle}
          >
            <NewFolderIcon />
          </button>
        )}
      </RepertoireHeader>
      <RepertoireCard>
        <ul className="repertoire-list">
          {naming && (
            <li>
              <CreateFolderForm onCreated={folderCreated} onCancel={close} />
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
