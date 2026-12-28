import { CreateItemForm } from './shared/CreateItemForm/CreateItemForm';
import { EmptyMoveTrees } from './elements/EmptyMoveTrees/EmptyMoveTrees';
import { NewFolderIcon } from './elements/NewFolderIcon/NewFolderIcon';
import { PlusIcon } from './shared/PlusIcon/PlusIcon';
import { CreateItemButton } from './shared/CreateItemButton/CreateItemButton';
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
            <CreateItemButton
              label="New move tree"
              expanded={naming === 'moveTree'}
              focus={closed === 'moveTree'}
              onClick={() => toggle('moveTree')}
            >
              <PlusIcon />
            </CreateItemButton>
            <CreateItemButton
              label="New folder"
              expanded={naming === 'folder'}
              focus={closed === 'folder'}
              onClick={() => toggle('folder')}
            >
              <NewFolderIcon />
            </CreateItemButton>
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
