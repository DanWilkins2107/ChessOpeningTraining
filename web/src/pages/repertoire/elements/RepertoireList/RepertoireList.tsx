import { CreateFolderForm } from '../CreateFolderForm/CreateFolderForm';
import { EmptyRepertoire } from '../EmptyRepertoire/EmptyRepertoire';
import { NewFolderIcon } from '../NewFolderIcon/NewFolderIcon';
import { RepertoireHeader } from '../RepertoireHeader/RepertoireHeader';
import { RepertoireTree } from '../RepertoireTree/RepertoireTree';
import { useNamingRow } from '../useNamingRow/useNamingRow';
import { useRepertoire } from '../useRepertoire/useRepertoire';
import './RepertoireList.css';

export function RepertoireList() {
  const { folders, move_trees, refetch } = useRepertoire();
  const { naming, closed, opener, open, toggle, close } = useNamingRow();
  const empty = folders.length === 0 && move_trees.length === 0;

  async function folderCreated() {
    await refetch();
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
      <RepertoireTree>
        {naming && (
          <li>
            <CreateFolderForm onCreated={folderCreated} onCancel={close} />
          </li>
        )}
      </RepertoireTree>
    </>
  );
}
