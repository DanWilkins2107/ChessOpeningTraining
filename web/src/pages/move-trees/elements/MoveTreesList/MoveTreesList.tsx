import { CreateItemForm } from './shared/CreateItemForm/CreateItemForm';
import { EmptyMoveTrees } from './elements/EmptyMoveTrees/EmptyMoveTrees';
import { NewFolderIcon } from './elements/NewFolderIcon/NewFolderIcon';
import { PlusIcon } from './shared/PlusIcon/PlusIcon';
import { MoveTreesAction } from './shared/MoveTreesAction/MoveTreesAction';
import { MoveTreesHeader } from '../../shared/MoveTreesHeader/MoveTreesHeader';
import { FolderTree } from './elements/FolderTree/FolderTree';
import { useFocusOnDelete } from './elements/useFocusOnDelete/useFocusOnDelete';
import { useNamingRow } from './shared/useNamingRow/useNamingRow';
import { useSavedMoveTrees } from '../../../../shared/useSavedMoveTrees/useSavedMoveTrees';

export function MoveTreesList() {
  const { folders, move_trees, refetch } = useSavedMoveTrees();
  const { naming, closed, toggle, close } = useNamingRow();
  const heading = useFocusOnDelete(folders.length + move_trees.length);
  const empty = folders.length === 0 && move_trees.length === 0;

  async function itemCreated() {
    await refetch();
    close();
  }

  if (empty && !naming) {
    return (
      <>
        <MoveTreesHeader headingRef={heading} />
        <EmptyMoveTrees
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
      <MoveTreesHeader headingRef={heading}>
        {!empty && (
          <>
            <MoveTreesAction
              label="New move tree"
              expanded={naming === 'moveTree'}
              focus={closed === 'moveTree'}
              onClick={() => toggle('moveTree')}
            >
              <PlusIcon />
            </MoveTreesAction>
            <MoveTreesAction
              label="New folder"
              expanded={naming === 'folder'}
              focus={closed === 'folder'}
              onClick={() => toggle('folder')}
            >
              <NewFolderIcon />
            </MoveTreesAction>
          </>
        )}
      </MoveTreesHeader>
      <FolderTree>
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
      </FolderTree>
    </>
  );
}
