import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { Button } from '../Button/Button';
import { CloseIcon } from '../CloseIcon/CloseIcon';
import { IconButton } from '../IconButton/IconButton';
import { NameInput } from '../NameInput/NameInput';
import { NamingRow } from '../NamingRow/NamingRow';
import { useRename } from './elements/useRename/useRename';

const WORDING = {
  folders: {
    label: 'Folder name',
    error: "Couldn't rename your folder, try again",
  },
  move_trees: {
    label: 'Move tree name',
    error: "Couldn't rename your move tree, try again",
  },
};

type RenameFormProps = {
  table: keyof typeof WORDING;
  id: string;
  name: string;
  plain?: boolean;
  onRenamed: () => Promise<unknown>;
  onClose: () => void;
  // Shown before the name.
  children: ReactNode;
};

const selectText = (input: HTMLInputElement | null) => input?.select();

export function RenameForm({
  table,
  id,
  name: current,
  plain,
  onRenamed,
  onClose,
  children,
}: RenameFormProps) {
  const [name, setName] = useState(current);
  const { label, error: renameFailedMessage } = WORDING[table];
  const { rename, pending, error } = useRename(
    table,
    id,
    renameFailedMessage,
    onRenamed,
  );
  const trimmed = name.trim();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (trimmed === current) onClose();
    // On the call, so a save that outlives this form can't close a later one.
    else rename(trimmed, { onSuccess: onClose });
  }

  return (
    <NamingRow compact plain={plain} onSubmit={submit} error={error}>
      {children}
      <NameInput
        // Defined outside, so it runs on opening only, not every render.
        ref={selectText}
        label={label}
        value={name}
        onChange={setName}
        onCancel={onClose}
      />
      <Button disabled={pending || trimmed === ''}>Save</Button>
      <IconButton label="Cancel rename" title="Cancel" onClick={onClose}>
        <CloseIcon />
      </IconButton>
    </NamingRow>
  );
}
