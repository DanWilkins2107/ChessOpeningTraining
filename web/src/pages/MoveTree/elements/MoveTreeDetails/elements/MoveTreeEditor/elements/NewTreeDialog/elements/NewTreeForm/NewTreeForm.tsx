import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { NAME_MAX_LENGTH } from '../../../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';
import type { Side } from '../../../../../../../../../../shared/Side/Side';
import { TextInput } from '../../../../../../../../../../shared/TextInput/TextInput';
import { useCreateMoveTree } from '../../../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import { DialogActions } from '../../shared/DialogActions/DialogActions';
import { SidePicker } from './elements/SidePicker/SidePicker';
import { lineMoveName } from './elements/lineMoveName/lineMoveName';
import { lineMoves } from './elements/lineMoves/lineMoves';
import { newTreeName } from './elements/newTreeName/newTreeName';
import './NewTreeForm.css';

type NewTreeFormProps = {
  treeName: string;
  side: Side;
  folderId: string | null;
  line: string[];
  onCreated: (created: { id: string; name: string }) => void;
  onCancel: () => void;
};

export function NewTreeForm({
  treeName,
  side: treeSide,
  folderId,
  line,
  onCreated,
  onCancel,
}: NewTreeFormProps) {
  const moveName = lineMoveName(line);
  const [name, setName] = useState(newTreeName(treeName, moveName));
  const [side, setSide] = useState(treeSide);
  const { createMoveTree, pending, error } = useCreateMoveTree(onCreated);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    createMoveTree({ folderId, name, side, moves: lineMoves(line) });
  }

  return (
    <form className="new-tree-form" onSubmit={submit}>
      <p className="new-tree-form-start">
        Starts from <strong>{moveName}</strong>
      </p>
      <TextInput
        label="Name"
        name="name"
        type="text"
        autoComplete="off"
        maxLength={NAME_MAX_LENGTH}
        defaultValue={name}
        onChange={setName}
      />
      <SidePicker side={side} onChange={setSide} />
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <DialogActions>
        <Button disabled={false} variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button disabled={pending || name.trim() === ''}>Create tree</Button>
      </DialogActions>
    </form>
  );
}
