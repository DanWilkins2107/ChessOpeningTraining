import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../../shared/Button/Button';
import { supabase } from '../../../../../../supabase';
import { createFolderErrorMessage } from './elements/createFolderErrorMessage/createFolderErrorMessage';
import { FolderTile } from '../../shared/FolderTile/FolderTile';
import { NameInput } from '../../../../shared/NameInput/NameInput';
import { NamingRow } from '../../../../shared/NamingRow/NamingRow';

type CreateFolderFormProps = {
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateFolderForm({
  onCreated,
  onCancel,
}: CreateFolderFormProps) {
  const [name, setName] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string>();

  async function createFolder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    const { error } = await supabase
      .from('folders')
      .insert({ name: name.trim() });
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
        label="Folder name"
        value={name}
        onChange={setName}
        onCancel={onCancel}
      />
      <Button disabled={pending || name.trim() === ''}>Create</Button>
    </NamingRow>
  );
}
