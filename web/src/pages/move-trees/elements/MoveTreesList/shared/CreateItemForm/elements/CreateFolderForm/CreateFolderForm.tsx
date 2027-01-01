import { useState } from 'react';
import type { FormEvent, Ref } from 'react';
import type { PostgrestError } from '@supabase/supabase-js';
import { useMutation } from '@tanstack/react-query';
import { CreateItemSheet } from '../../shared/CreateItemSheet/CreateItemSheet';
import { supabase } from '../../../../../../../../supabase';
import { createFolderErrorMessage } from './elements/createFolderErrorMessage/createFolderErrorMessage';
import { FolderTile } from '../../../../../../../../shared/FolderTile/FolderTile';
import { NameInput } from '../../../../../../../../shared/NameInput/NameInput';
import { NamingRow } from '../../../../../../../../shared/NamingRow/NamingRow';
import { NamingRowActions } from './elements/NamingRowActions/NamingRowActions';
import type { MoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';

type CreateFolderFormProps = {
  parentFolder: Pick<MoveTreeFolder, 'id' | 'name'> | null;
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
  const {
    mutate: saveFolder,
    isPending: pending,
    error: saveError,
  } = useMutation<void, PostgrestError>({
    mutationFn: async () => {
      const { error } = await supabase
        .from('folders')
        .insert({ parent_id: parentFolder?.id ?? null, name: name.trim() });
      if (error) throw error;
    },
    // Here, not on the mutate call, so it still runs if the form closes before
    // the save finishes.
    onSuccess: () => {
      setName('');
      return onCreated();
    },
  });
  const errorMessage = saveError
    ? createFolderErrorMessage(saveError)
    : undefined;

  function createFolder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveFolder();
  }

  if (modal)
    return (
      <CreateItemSheet
        title="New folder"
        folderName={parentFolder?.name}
        name={name}
        pending={pending}
        error={errorMessage}
        onNameChange={setName}
        onSubmit={createFolder}
        onCancel={onCancel}
      />
    );

  return (
    <NamingRow onSubmit={createFolder} error={errorMessage}>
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
