import { useState } from 'react';
import type { FormEvent, Ref } from 'react';
import { Button } from '../../../../../../../../shared/Button/Button';
import { Side } from '../../../../../../../../shared/Side/Side';
import { NameInput } from '../../../../../../../../shared/NameInput/NameInput';
import { NamingRow } from '../../../../../../../../shared/NamingRow/NamingRow';
import { SideSwitch } from './elements/SideSwitch/SideSwitch';
import { useCreateMoveTree } from '../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import './CreateMoveTreeForm.css';

type CreateMoveTreeFormProps = {
  folderId: string | null;
  nameRef?: Ref<HTMLInputElement>;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateMoveTreeForm({
  folderId,
  nameRef,
  onCreated,
  onCancel,
}: CreateMoveTreeFormProps) {
  const [name, setName] = useState('');
  const [side, setSide] = useState<Side>(Side.White);
  const { createMoveTree, pending, error } = useCreateMoveTree(async () => {
    setName('');
    await onCreated();
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    createMoveTree({ folderId, name, side });
  }

  return (
    <NamingRow onSubmit={submit} error={error}>
      <SideSwitch side={side} onChange={setSide} />
      <NameInput
        ref={nameRef}
        label="Move tree name"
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
