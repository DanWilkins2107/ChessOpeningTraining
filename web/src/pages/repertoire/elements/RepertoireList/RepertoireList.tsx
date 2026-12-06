import { useState } from 'react';
import { CreateFolderForm } from '../CreateFolderForm/CreateFolderForm';
import { CreateMoveTreeForm } from '../CreateMoveTreeForm/CreateMoveTreeForm';
import { PIECES } from '../../../../shared/pieces/pieces.constants';
import { EmptyRepertoire } from '../EmptyRepertoire/EmptyRepertoire';
import { FolderItem } from '../FolderItem/FolderItem';
import { MoveTreeItem } from '../MoveTreeItem/MoveTreeItem';
import { RepertoireCard } from '../RepertoireCard/RepertoireCard';
import { useNamingRow } from '../useNamingRow/useNamingRow';
import { useRepertoire } from '../useRepertoire/useRepertoire';
import './RepertoireList.css';

export function RepertoireList() {
  const repertoire = useRepertoire();
  const { naming, closed, opener, open, toggle, close } = useNamingRow();
  const [namingTree, setNamingTree] = useState(false);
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

  async function moveTreeCreated() {
    await repertoire.refetch();
    setNamingTree(false);
  }

  if (empty && !naming && !namingTree) {
    return (
      <EmptyRepertoire
        onCreateFolder={open}
        onCreateMoveTree={() => setNamingTree(true)}
        focusCreate={closed}
      />
    );
  }

  return (
    <>
      {!empty && (
        <div className="repertoire-list-actions">
          <button
            type="button"
            className="repertoire-list-new-move-tree"
            aria-expanded={namingTree}
            aria-label="New move tree"
            onClick={() => {
              setNamingTree(!namingTree);
              close();
            }}
          >
            <img src={PIECES.P.image} alt="" />
            <span className="repertoire-list-new-move-tree-long">New move tree</span>
            <span className="repertoire-list-new-move-tree-short">New</span>
          </button>
          <button
            type="button"
            ref={opener}
            className="repertoire-list-new-folder"
            aria-label="New folder"
            title="New folder"
            aria-expanded={naming}
            onClick={() => {
              toggle();
              setNamingTree(false);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h4l2 2.2h7A2.5 2.5 0 0 1 21 8.7v8.8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z" />
              <path
                className="repertoire-list-new-folder-plus"
                d="M12 10v6M9 13h6"
              />
            </svg>
          </button>
        </div>
      )}
      <RepertoireCard>
        <ul className="repertoire-list">
          {namingTree && (
            <li>
              <CreateMoveTreeForm
                folderId={null}
                onCreated={moveTreeCreated}
                onCancel={() => setNamingTree(false)}
              />
            </li>
          )}
          {naming && (
            <li>
              <CreateFolderForm onCreated={folderCreated} onCancel={close} />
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
