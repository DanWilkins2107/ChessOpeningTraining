import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../shared/ErrorMessage/ErrorMessage';
import { supabase } from '../../../../supabase';
import { createFolderErrorMessage } from '../createFolderErrorMessage/createFolderErrorMessage';
import { FolderTile } from '../FolderTile/FolderTile';
import { NameInput } from '../NameInput/NameInput';
import '../NamingRow/NamingRow.css';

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
    <form className="naming-row" onSubmit={createFolder}>
      <div className="naming-row-fields">
        <FolderTile />
        <NameInput
          label="Folder name"
          value={name}
          onChange={setName}
          onCancel={onCancel}
        />
        <Button disabled={pending || name.trim() === ''}>Create</Button>
      </div>
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </form>
  );
}
