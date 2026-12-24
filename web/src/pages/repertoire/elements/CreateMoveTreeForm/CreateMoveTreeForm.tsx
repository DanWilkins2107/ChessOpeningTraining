// fallow-ignore-file unused-file -- 29e35967 2027-01-29 landed ahead of showing create move tree in the repertoire (dda98ea4), its first consumer.
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../shared/Button/Button';
import { Side } from '../../../../shared/Side/Side';
import { NameInput } from '../../shared/NameInput/NameInput';
import { NamingRow } from '../../shared/NamingRow/NamingRow';
import { SideSwitch } from './elements/SideSwitch/SideSwitch';
import { useCreateMoveTree } from './elements/useCreateMoveTree/useCreateMoveTree';
import './CreateMoveTreeForm.css';

type CreateMoveTreeFormProps = {
  folderId: string | null;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateMoveTreeForm({
  folderId,
  onCreated,
  onCancel,
}: CreateMoveTreeFormProps) {
  const [name, setName] = useState('');
  const [side, setSide] = useState<Side>(Side.White);
  const { createMoveTree, pending, error } = useCreateMoveTree();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    createMoveTree(
      { folderId, name, side },
      {
        onSuccess: async () => {
          setName('');
          await onCreated();
        },
      },
    );
  }

  return (
    <NamingRow onSubmit={submit} error={error}>
      <SideSwitch side={side} onChange={setSide} />
      <NameInput
        label="Move tree name"
        value={name}
        onChange={setName}
        onCancel={onCancel}
      />
      <div className="create-move-tree-submit">
        <Button disabled={pending || name.trim() === ''}>Create</Button>
      </div>
    </NamingRow>
  );
}
