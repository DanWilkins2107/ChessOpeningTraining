import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../shared/Button/Button';
import { createFolderErrorMessage } from '../createFolderErrorMessage/createFolderErrorMessage';
import { FolderTile } from '../FolderTile/FolderTile';
import { NameInput } from '../NameInput/NameInput';
import { NamingRow } from '../NamingRow/NamingRow';

type CreateFolderFormProps = {
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
  parentId?: string | null;
};

export function CreateFolderForm({
  onCreated,
  onCancel,
  parentId = null,
}: CreateFolderFormProps) {
  const client = useQueryClient();
  const [name, setName] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string>();

  async function createFolder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    // PROTOTYPE: add to the cached repertoire instead of inserting.
    const error = null as Parameters<typeof createFolderErrorMessage>[0] | null;
    client.setQueryData(
      ['repertoire', 'proto'],
      (data: { folders: object[] }) => ({
        ...data,
        folders: [
          ...data.folders,
          { id: crypto.randomUUID(), name: name.trim(), parent_id: parentId },
        ],
      }),
    );
    setPending(false);
    if (error) {
      setError(createFolderErrorMessage(error));
      return;
    }
    setError(undefined);
    setName('');
    await onCreated();
  }

  return (
    <NamingRow onSubmit={createFolder} error={error}>
      <FolderTile />
      <NameInput
        label={parentId ? "Subfolder name" : "Folder name"}
        value={name}
        onChange={setName}
        onCancel={onCancel}
      />
      <Button disabled={pending || name.trim() === ''}>Create</Button>
    </NamingRow>
  );
}
