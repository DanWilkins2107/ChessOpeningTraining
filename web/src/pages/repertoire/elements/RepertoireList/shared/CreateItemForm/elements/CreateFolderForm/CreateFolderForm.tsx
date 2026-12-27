import { useState } from 'react';
import type { FormEvent, Ref } from 'react';
import { Button } from '../../../../../../../../shared/Button/Button';
import { supabase } from '../../../../../../../../supabase';
import { createFolderErrorMessage } from './elements/createFolderErrorMessage/createFolderErrorMessage';
import { FolderTile } from '../../../../../../../../shared/FolderTile/FolderTile';
import { NameInput } from '../../../../../../../../shared/NameInput/NameInput';
import { NamingRow } from '../../../../../../../../shared/NamingRow/NamingRow';
import '../CreateMoveTreeForm/CreateMoveTreeForm.css';

type CreateFolderFormProps = {
  parentId: string | null;
  nameRef?: Ref<HTMLInputElement>;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateFolderForm({
  parentId,
  nameRef,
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
      .insert({ parent_id: parentId, name: name.trim() });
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
        ref={nameRef}
        label="Folder name"
        value={name}
        onChange={setName}
        onCancel={onCancel}
      />
      <div className="create-move-tree-submit">
        <Button disabled={pending} variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button disabled={pending || name.trim() === ''}>Create</Button>
      </div>
    </NamingRow>
  );
}
