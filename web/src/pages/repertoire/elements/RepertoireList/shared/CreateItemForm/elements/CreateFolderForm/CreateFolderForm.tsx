import { useState } from 'react';
import type { FormEvent, Ref } from 'react';
import { CreateItemSheet } from '../../shared/CreateItemSheet/CreateItemSheet';
import { supabase } from '../../../../../../../../supabase';
import { createFolderErrorMessage } from './elements/createFolderErrorMessage/createFolderErrorMessage';
import { FolderTile } from '../../../../../../../../shared/FolderTile/FolderTile';
import { NameInput } from '../../../../../../../../shared/NameInput/NameInput';
import { NamingRow } from '../../../../../../../../shared/NamingRow/NamingRow';
import { NamingRowActions } from '../../shared/NamingRowActions/NamingRowActions';
import type { RepertoireFolder } from '../../../../../../../../shared/RepertoireFolder/RepertoireFolder';

type CreateFolderFormProps = {
  parentFolder: Pick<RepertoireFolder, 'id' | 'name'> | null;
  modal: boolean;
  nameRef?: Ref<HTMLInputElement>;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateFolderForm({
  parentFolder,
  modal,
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
      .insert({ parent_id: parentFolder?.id ?? null, name: name.trim() });
    setPending(false);
    if (error) {
      setError(createFolderErrorMessage(error));
      return;
    }
    setError(undefined);
    setName('');
    await onCreated();
  }

  if (modal)
    return (
      <CreateItemSheet
        title="New folder"
        folderName={parentFolder?.name}
        name={name}
        pending={pending}
        error={error}
        onNameChange={setName}
        onSubmit={createFolder}
        onCancel={onCancel}
      />
    );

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
      <NamingRowActions name={name} pending={pending} onCancel={onCancel} />
    </NamingRow>
  );
}
