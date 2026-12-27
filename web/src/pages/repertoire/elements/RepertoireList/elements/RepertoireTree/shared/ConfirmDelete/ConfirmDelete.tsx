import { useMutation } from '@tanstack/react-query';
import { Button } from '../../../../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { supabase } from '../../../../../../../../supabase';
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
  const { mutate, isPending, isError } = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: onDeleted,
  });

  function close() {
    if (!isPending) onClose();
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
          aria-disabled={isPending}
          onClick={() => {
            if (!isPending) mutate();
          }}
        >
          Delete
        </Button>
        <Button
          variant="secondary"
          disabled={false}
          aria-disabled={isPending}
          autoFocus
          onClick={close}
        >
          Cancel
        </Button>
      </div>
      {isError && (
        <div className="confirm-delete-error">
          <ErrorMessage>{`Couldn't delete your ${NOUN[table]}, try again`}</ErrorMessage>
        </div>
      )}
    </div>
  );
}
