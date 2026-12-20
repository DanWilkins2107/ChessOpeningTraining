// fallow-ignore-file unused-file -- 29e35967 2027-01-29 landed ahead of showing create move tree in the repertoire (dda98ea4), its first consumer.
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../shared/Button/Button';
import { NameInput } from '../NameInput/NameInput';
import { NamingRow } from '../NamingRow/NamingRow';
import { PawnTile } from '../PawnTile/PawnTile';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import { SidePicker } from '../SidePicker/SidePicker';
import { useCreateMoveTree } from '../useCreateMoveTree/useCreateMoveTree';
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
  const [side, setSide] = useState<RepertoireMoveTree['side']>('white');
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
      <PawnTile side={side} />
      <NameInput
        label="Move tree name"
        value={name}
        onChange={setName}
        onCancel={onCancel}
      />
      <div className="create-move-tree-actions">
        <SidePicker side={side} onChange={setSide} />
        <Button disabled={pending || name.trim() === ''}>Create</Button>
      </div>
    </NamingRow>
  );
}
