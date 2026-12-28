import { CreateItemForm } from './shared/CreateItemForm/CreateItemForm';
import { EmptyRepertoire } from './elements/EmptyRepertoire/EmptyRepertoire';
import { NewFolderIcon } from './elements/NewFolderIcon/NewFolderIcon';
import { PlusIcon } from './shared/PlusIcon/PlusIcon';
import { RepertoireAction } from './shared/RepertoireAction/RepertoireAction';
import { RepertoireHeader } from '../../shared/RepertoireHeader/RepertoireHeader';
import { RepertoireTree } from './elements/RepertoireTree/RepertoireTree';
import { useNamingRow } from './shared/useNamingRow/useNamingRow';
import { useRepertoire } from '../../../../shared/useRepertoire/useRepertoire';

export function RepertoireList() {
  const { folders, move_trees, refetch } = useRepertoire();
  const { naming, itemInRow, itemInModal, closed, toggle, close } = useNamingRow();
  const empty = folders.length === 0 && move_trees.length === 0;

  async function itemCreated() {
    await refetch();
    close();
  }

  if (empty && !itemInRow) {
    return (
      <>
        <RepertoireHeader />
        <EmptyRepertoire
          onCreateMoveTree={() => toggle('moveTree')}
          onCreateFolder={() => toggle('folder')}
          focusCreateMoveTree={closed === 'moveTree'}
          focusCreateFolder={closed === 'folder'}
        />
        <CreateItemForm
          item={itemInModal}
          modal
          parentFolder={null}
          onCreated={itemCreated}
          onCancel={close}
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
      <RepertoireTree>
        {itemInRow && (
          <li>
            <CreateItemForm
              item={itemInRow}
              parentFolder={null}
              onCreated={itemCreated}
              onCancel={close}
            />
          </li>
        )}
      </RepertoireTree>
      <CreateItemForm
        item={itemInModal}
        modal
        parentFolder={null}
        onCreated={itemCreated}
        onCancel={close}
      />
    </>
  );
}
