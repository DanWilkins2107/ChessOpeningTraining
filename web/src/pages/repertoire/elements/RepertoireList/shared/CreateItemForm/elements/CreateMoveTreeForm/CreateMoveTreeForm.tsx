import { useState } from 'react';
import type { FormEvent, Ref } from 'react';
import { CreateItemSheet } from '../../shared/CreateItemSheet/CreateItemSheet';
import { Side } from '../../../../../../../../shared/Side/Side';
import { NameInput } from '../../../../../../../../shared/NameInput/NameInput';
import { NamingRow } from '../../../../../../../../shared/NamingRow/NamingRow';
import { NamingRowActions } from '../../shared/NamingRowActions/NamingRowActions';
import type { RepertoireFolder } from '../../../../../../../../shared/RepertoireFolder/RepertoireFolder';
import { SidePicker } from '../../../../../../../../shared/SidePicker/SidePicker';
import { SideSwitch } from './elements/SideSwitch/SideSwitch';
import { useCreateMoveTree } from '../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';

type CreateMoveTreeFormProps = {
  parentFolder: Pick<RepertoireFolder, 'id' | 'name'> | null;
  modal: boolean;
  nameRef?: Ref<HTMLInputElement>;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateMoveTreeForm({
  parentFolder,
  modal,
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
    createMoveTree({ folderId: parentFolder?.id ?? null, name, side });
  }

  if (modal)
    return (
      <CreateItemSheet
        title="New move tree"
        folderName={parentFolder?.name}
        name={name}
        pending={pending}
        error={error}
        onNameChange={setName}
        onSubmit={submit}
        onCancel={onCancel}
      >
        <SidePicker side={side} onChange={setSide} />
      </CreateItemSheet>
    );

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
      <NamingRowActions name={name} pending={pending} onCancel={onCancel} />
    </NamingRow>
  );
}
