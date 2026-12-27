import { useState } from 'react';
import type { FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Button } from '../../../../../../../../../../shared/Button/Button';
import { CloseIcon } from '../../../../../../../../../../shared/RenameMoveTreeForm/elements/CloseIcon/CloseIcon';
import { FolderChevron } from '../../../../../../../../../../shared/FolderToggle/elements/FolderChevron/FolderChevron';
import { FolderTile } from '../../../../../../../../../../shared/FolderTile/FolderTile';
import { IconButton } from '../../../../../../../../../../shared/IconButton/IconButton';
import { NameInput } from '../../../../../../../../../../shared/NameInput/NameInput';
import { NamingRow } from '../../../../../../../../../../shared/NamingRow/NamingRow';
import { supabase } from '../../../../../../../../../../supabase';
import './RenameFolderForm.css';

type RenameFolderFormProps = {
  id: string;
  name: string;
  expanded: boolean;
  onRenamed: () => Promise<unknown>;
  onClose: () => void;
};

const selectText = (input: HTMLInputElement | null) => input?.select();

export function RenameFolderForm({
  id,
  name: current,
  expanded,
  onRenamed,
  onClose,
}: RenameFolderFormProps) {
  const [name, setName] = useState(current);
  const { mutate, isPending, isError } = useMutation({
    mutationFn: async (name: string) => {
      const { error } = await supabase
        .from('folders')
        .update({ name })
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: onRenamed,
  });
  const trimmed = name.trim();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (trimmed === current) onClose();
    else mutate(trimmed, { onSuccess: onClose });
  }

  return (
    <NamingRow
      compact
      onSubmit={submit}
      error={isError ? "Couldn't rename your folder, try again" : undefined}
    >
      <span className="rename-folder-lead">
        <FolderChevron open={expanded} />
        <FolderTile />
      </span>
      <NameInput
        ref={selectText}
        label="Folder name"
        value={name}
        onChange={setName}
        onCancel={onClose}
      />
      <Button disabled={isPending || trimmed === ''}>Save</Button>
      <IconButton label="Cancel rename" title="Cancel" onClick={onClose}>
        <CloseIcon />
      </IconButton>
    </NamingRow>
  );
}
