import { useMutation } from '@tanstack/react-query';
import { Button } from '../Button/Button';
import { ErrorMessage } from '../ErrorMessage/ErrorMessage';
import { IconButton } from '../IconButton/IconButton';
import { supabase } from '../../supabase';
import { useRefocus } from '../useRefocus/useRefocus';
import './DeleteMoveTree.css';

export function DeleteButton({
  name,
  focus,
  onClick,
}: {
  name: string;
  focus: boolean;
  onClick: () => void;
}) {
  const button = useRefocus(focus);
  return (
    <IconButton
      ref={button}
      label={`Delete ${name}`}
      title="Delete"
      onClick={onClick}
    >
      <svg className="delete-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
      </svg>
    </IconButton>
  );
}

export function ConfirmDeleteMoveTree({
  id,
  name,
  onDeleted,
  onClose,
}: {
  id: string;
  name: string;
  onDeleted: () => unknown;
  onClose: () => void;
}) {
  const { mutate, isPending, isError } = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from('move_trees').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: onDeleted,
  });

  return (
    <div
      className="confirm-delete"
      role="group"
      aria-label={`Delete ${name}?`}
      onKeyDown={(event) => event.key === 'Escape' && onClose()}
    >
      <p className="confirm-delete-text">
        Delete <strong>{name}</strong>? This can’t be undone.
      </p>
      <div className="confirm-delete-actions">
        <Button variant="danger" disabled={isPending} onClick={() => mutate()}>
          Delete
        </Button>
        <Button
          variant="secondary"
          disabled={isPending}
          autoFocus
          onClick={onClose}
        >
          Cancel
        </Button>
      </div>
      {isError && (
        <ErrorMessage>Couldn't delete your move tree, try again</ErrorMessage>
      )}
    </div>
  );
}
