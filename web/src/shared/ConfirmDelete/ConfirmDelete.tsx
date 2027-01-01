import { Button } from '../Button/Button';
import { ErrorMessage } from '../ErrorMessage/ErrorMessage';
import { supabase } from '../../supabase';
import { useSave } from '../useSave/useSave';
import './ConfirmDelete.css';

const NOUN = { folders: 'folder', move_trees: 'move tree' };

type ConfirmDeleteProps = {
  table: keyof typeof NOUN;
  id: string;
  name: string;
  // Of a folder, such as "2 subfolders and 1 move tree", or empty.
  contents?: string;
  onDeleted: () => Promise<unknown>;
  onClose: () => void;
};

export function ConfirmDelete({
  table,
  id,
  name,
  contents,
  onDeleted,
  onClose,
}: ConfirmDeleteProps) {
  const {
    save: deleteItem,
    pending,
    error,
  } = useSave({
    request: () => supabase.from(table).delete().eq('id', id),
    onSaved: onDeleted,
    errorMessage: () => `Couldn't delete your ${NOUN[table]}, try again`,
  });

  function close() {
    if (!pending) onClose();
  }

  return (
    <div
      className="confirm-delete"
      role="group"
      aria-label={`Delete ${name}?`}
      onKeyDown={(event) => {
        if (event.key === 'Escape') close();
      }}
    >
      <p className="confirm-delete-text">
        Delete <strong>{name}</strong>
        {contents && (
          <>
            {' '}
            and the <strong>{contents}</strong> inside
          </>
        )}
        ? This can’t be undone.
      </p>
      <div className="confirm-delete-actions">
        <Button
          variant="danger"
          disabled={false}
          aria-disabled={pending}
          onClick={() => {
            if (!pending) deleteItem();
          }}
        >
          Delete
        </Button>
        <Button
          variant="secondary"
          disabled={false}
          aria-disabled={pending}
          autoFocus
          onClick={close}
        >
          Cancel
        </Button>
      </div>
      {error && (
        <div className="confirm-delete-error">
          <ErrorMessage>{error}</ErrorMessage>
        </div>
      )}
    </div>
  );
}
