import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../../../../../../../../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../../../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { NAME_MAX_LENGTH } from '../../../../../../../../../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';
import { TextInput } from '../../../../../../../../../../../../../../../../shared/TextInput/TextInput';
import { movesAfter } from '../../../../../../../../../../../../../../../../shared/movesAfter/movesAfter';
import type { useCreateMoveTree } from '../../../../../../../../../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import { DialogActions } from '../../../../../../../../../../../../../../../../shared/DialogActions/DialogActions';
import { SidePicker } from '../../../../../../../../../../../../../../../../shared/SidePicker/SidePicker';
import { RemoveLineOption } from './elements/RemoveLineOption/RemoveLineOption';
import { lineMoveName } from '../../shared/lineMoveName/lineMoveName';
import { lineMoves } from './elements/lineMoves/lineMoves';
import { newTreeName } from './elements/newTreeName/newTreeName';
import type { SourceTree } from '../../../../shared/SourceTree/SourceTree';
import './NewTreeForm.css';

type NewTreeFormProps = ReturnType<typeof useCreateMoveTree> & {
  source: SourceTree;
  removeLine: boolean;
  onRemoveLineChange: (removeLine: boolean) => void;
  onCancel: () => void;
};

export function NewTreeForm({
  source,
  createMoveTree,
  pending,
  error,
  removeLine,
  onRemoveLineChange,
  onCancel,
}: NewTreeFormProps) {
  const moveName = lineMoveName(source.line, source.startFen);
  const [name, setName] = useState(newTreeName(source.name, moveName));
  const [side, setSide] = useState(source.side);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { moves, line } = source;
    createMoveTree({
      folderId: source.folderId,
      name,
      side,
      startFen: source.startFen,
      moves: lineMoves(moves, line, removeLine ? movesAfter(moves, line) : []),
    });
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
      <RemoveLineOption
        source={source}
        checked={removeLine}
        disabled={pending}
        onChange={onRemoveLineChange}
      />
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <DialogActions>
        <Button disabled={pending} variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button disabled={pending || name.trim() === ''}>Create tree</Button>
      </DialogActions>
    </form>
  );
}
