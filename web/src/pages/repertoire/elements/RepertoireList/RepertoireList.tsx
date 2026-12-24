import { CreateItemForm } from './shared/CreateItemForm/CreateItemForm';
import { EmptyRepertoire } from './elements/EmptyRepertoire/EmptyRepertoire';
import { FolderItem } from './elements/FolderItem/FolderItem';
import { MoveTreeItem } from './shared/MoveTreeItem/MoveTreeItem';
import { NewFolderIcon } from './elements/NewFolderIcon/NewFolderIcon';
import { PlusIcon } from './shared/PlusIcon/PlusIcon';
import { RepertoireAction } from './shared/RepertoireAction/RepertoireAction';
import { RepertoireCard } from '../../shared/RepertoireCard/RepertoireCard';
import { RepertoireHeader } from '../../shared/RepertoireHeader/RepertoireHeader';
import { useNamingRow } from './shared/useNamingRow/useNamingRow';
import { useRepertoire } from './elements/useRepertoire/useRepertoire';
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

  async function itemCreated() {
    await repertoire.refetch();
    close();
  }

  if (empty && !naming) {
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
            <RepertoireAction
              label="New move tree"
              expanded={naming === 'moveTree'}
              focus={closed === 'moveTree'}
              onClick={() => toggle('moveTree')}
            >
              <PlusIcon />
            </RepertoireAction>
            <RepertoireAction
              label="New folder"
              expanded={naming === 'folder'}
              focus={closed === 'folder'}
              onClick={() => toggle('folder')}
            >
              <NewFolderIcon />
            </RepertoireAction>
          </>
        )}
      </RepertoireHeader>
      <RepertoireCard>
        <ul className="repertoire-list">
          {naming && (
            <li>
              <CreateItemForm
                item={naming}
                folderId={null}
                onCreated={itemCreated}
                onCancel={close}
              />
            </li>
          )}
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
            <MoveTreeItem key={moveTree.id} moveTree={moveTree} />
          ))}
        </ul>
      </RepertoireCard>
    </>
  );
}
