import { CreateItemForm } from './shared/CreateItemForm/CreateItemForm';
import { EmptyRepertoire } from './elements/EmptyRepertoire/EmptyRepertoire';
import { NewFolderIcon } from './elements/NewFolderIcon/NewFolderIcon';
import { PlusIcon } from './shared/PlusIcon/PlusIcon';
import { RepertoireAction } from './shared/RepertoireAction/RepertoireAction';
import { RepertoireHeader } from '../../shared/RepertoireHeader/RepertoireHeader';
import { RepertoireTree } from './elements/RepertoireTree/RepertoireTree';
import { useFocusOnDelete } from './elements/useFocusOnDelete/useFocusOnDelete';
import { useNamingRow } from './shared/useNamingRow/useNamingRow';
import { useRepertoire } from '../../../../shared/useRepertoire/useRepertoire';

export function RepertoireList() {
  const { folders, move_trees, refetch } = useRepertoire();
  const { naming, closed, toggle, close } = useNamingRow();
  const heading = useFocusOnDelete(folders.length + move_trees.length);
  const empty = folders.length === 0 && move_trees.length === 0;

  async function itemCreated() {
    await refetch();
    close();
  }

  // A modal, so the page behind it stays as it was.
  const modal = naming === 'moveTree' && (
    <CreateItemForm
      key="new-move-tree"
      item="moveTree"
      folderId={null}
      onCreated={itemCreated}
      onCancel={close}
    />
  );

  if (empty && naming !== 'folder') {
    return (
      <>
        <RepertoireHeader headingRef={heading} />
        <EmptyRepertoire
          onCreateMoveTree={() => toggle('moveTree')}
          onCreateFolder={() => toggle('folder')}
          focusCreateMoveTree={closed === 'moveTree'}
          focusCreateFolder={closed === 'folder'}
        />
        {modal}
      </>
    );
  }

  return (
    <>
      <RepertoireHeader headingRef={heading}>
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
      <RepertoireTree>
        {naming === 'folder' && (
          <li>
            <CreateItemForm
              item={naming}
              folderId={null}
              onCreated={itemCreated}
              onCancel={close}
            />
          </li>
        )}
      </RepertoireTree>
      {modal}
    </>
  );
}
