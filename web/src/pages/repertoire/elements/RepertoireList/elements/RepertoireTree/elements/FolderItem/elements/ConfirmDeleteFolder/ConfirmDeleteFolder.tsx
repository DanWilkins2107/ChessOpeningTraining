import { useMutation } from '@tanstack/react-query';
import { Button } from '../../../../../../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import type { RepertoireFolder } from '../../../../../../../../../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { supabase } from '../../../../../../../../../../supabase';
import './ConfirmDeleteFolder.css';

type ConfirmDeleteFolderProps = {
  id: string;
  name: string;
  folders: RepertoireFolder[];
  moveTrees: RepertoireMoveTree[];
  onDeleted: () => unknown;
  onClose: () => void;
};

function idsInside(id: string, folders: RepertoireFolder[]): string[] {
  return folders
    .filter((folder) => folder.parent_id === id)
    .flatMap((folder) => [folder.id, ...idsInside(folder.id, folders)]);
}

function count(amount: number, noun: string) {
  return amount > 0 && `${amount} ${noun}${amount === 1 ? '' : 's'}`;
}

export function ConfirmDeleteFolder({
  id,
  name,
  folders,
  moveTrees,
  onDeleted,
  onClose,
}: ConfirmDeleteFolderProps) {
  const { mutate, isPending, isError } = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from('folders').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: onDeleted,
  });
  const subfolders = idsInside(id, folders);
  const inside = [id, ...subfolders];
  const trees = moveTrees.filter(
    ({ folder_id }) => folder_id !== null && inside.includes(folder_id),
  );
  const contents = [
    count(subfolders.length, 'subfolder'),
    count(trees.length, 'move tree'),
  ]
    .filter(Boolean)
    .join(' and ');

  return (
    <div
      className="confirm-delete-folder"
      role="group"
      aria-label={`Delete ${name}?`}
      onKeyDown={(event) => event.key === 'Escape' && !isPending && onClose()}
    >
      <p className="confirm-delete-folder-text">
        Delete <strong>{name}</strong>
        {contents && (
          <>
            {' '}
            and the <strong>{contents}</strong> inside
          </>
        )}
        ? This can’t be undone.
      </p>
      <div className="confirm-delete-folder-actions">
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
        <ErrorMessage>Couldn't delete your folder, try again</ErrorMessage>
      )}
    </div>
  );
}
