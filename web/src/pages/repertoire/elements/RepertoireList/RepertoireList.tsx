import { useState } from 'react';
import { FolderPlusIcon, PlusIcon } from '../AddIcons/AddIcons';
import '../AddIcons/AddIcons.css';
import { CreateMoveTreeForm } from '../CreateMoveTreeForm/CreateMoveTreeForm';
import { CreateFolderForm } from '../CreateFolderForm/CreateFolderForm';
import { EmptyRepertoire } from '../EmptyRepertoire/EmptyRepertoire';
import { FolderItem } from '../FolderItem/FolderItem';
import { MoveTreeItem } from '../MoveTreeItem/MoveTreeItem';
import { RepertoireCard } from '../RepertoireCard/RepertoireCard';
import { useNamingRow } from '../useNamingRow/useNamingRow';
import { useRepertoire } from '../useRepertoire/useRepertoire';
import './RepertoireList.css';

export function RepertoireList() {
  const repertoire = useRepertoire();
  const { closed, opener, open, close } = useNamingRow();
  // PROTOTYPE: one naming row, for either a move tree or a folder.
  const [naming, setNaming] = useState<'tree' | 'folder' | null>(null);
  const closeRow = () => {
    setNaming(null);
    close();
  };
  const folders = repertoire.folders.filter(
    (folder) => folder.parent_id === null,
  );
  const moveTrees = repertoire.move_trees.filter(
    (moveTree) => moveTree.folder_id === null,
  );
  const empty = folders.length === 0 && moveTrees.length === 0;

  async function folderCreated() {
    closeRow();
  }

  if (empty && !naming) {
    return <EmptyRepertoire onCreateFolder={() => {
          open();
          setNaming('folder');
        }} focusCreate={closed} />;
  }

  return (
    <>
      {!empty && (
        <div className="repertoire-list-actions">
          <button
            type="button"
            className="add-button add-button-heading"
            aria-label="New move tree"
            title="New move tree"
            aria-expanded={naming === 'tree'}
            onClick={() => setNaming(naming === 'tree' ? null : 'tree')}
          >
            <PlusIcon />
          </button>
          <button
            type="button"
            ref={opener}
            className="add-button add-button-heading"
            aria-label="New folder"
            title="New folder"
            aria-expanded={naming === 'folder'}
            onClick={() => setNaming(naming === 'folder' ? null : 'folder')}
          >
            <FolderPlusIcon />
          </button>
        </div>
      )}
      <RepertoireCard>
        <ul className="repertoire-list">
          {naming && (
            <li>
              {naming === 'tree' ? (
                <CreateMoveTreeForm
                  folderId={null}
                  onCreated={closeRow}
                  onCancel={closeRow}
                />
              ) : (
                <CreateFolderForm onCreated={folderCreated} onCancel={closeRow} />
              )}
            </li>
          )}
          {folders.map((folder) => (
            <FolderItem
              key={folder.id}
              folder={folder}
              folders={repertoire.folders}
              moveTrees={repertoire.move_trees}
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
