import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../../../../../../../../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../../../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { NAME_MAX_LENGTH } from '../../../../../../../../../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';
import { TextInput } from '../../../../../../../../../../../../../../../../shared/TextInput/TextInput';
import { linePosition } from '../../../../../../../../../../../../../../../../shared/linePosition/linePosition';
import type { useCreateMoveTree } from '../../../../../../../../../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import { DialogActions } from '../../shared/DialogActions/DialogActions';
import { RemoveLineOption } from './elements/RemoveLineOption/RemoveLineOption';
import { SwitchOption } from './elements/SwitchOption/SwitchOption';
import { SidePicker } from './elements/SidePicker/SidePicker';
import { lineMoveName } from './elements/lineMoveName/lineMoveName';
import { newTreeMoves } from './elements/newTreeMoves/newTreeMoves';
import { newTreeName } from './elements/newTreeName/newTreeName';
import type { SourceTree } from '../../../../shared/SourceTree/SourceTree';
import './NewTreeForm.css';

type NewTreeFormProps = ReturnType<typeof useCreateMoveTree> & {
  source: SourceTree;
  keepEarlier: boolean;
  onKeepEarlierChange: (keepEarlier: boolean) => void;
  removeLine: boolean;
  onRemoveLineChange: (removeLine: boolean) => void;
  onCancel: () => void;
};

export function NewTreeForm({
  source,
  createMoveTree,
  pending,
  error,
  keepEarlier,
  onKeepEarlierChange,
  removeLine,
  onRemoveLineChange,
  onCancel,
}: NewTreeFormProps) {
  const moveName = lineMoveName(source.line);
  const [name, setName] = useState(newTreeName(source.name, moveName));
  const [side, setSide] = useState(source.side);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    createMoveTree({
      folderId: source.folderId,
      name,
      side,
      startFen: keepEarlier ? source.startFen : linePosition(source.line).value,
      moves: newTreeMoves(source, keepEarlier, removeLine),
    });
  }

  return (
    <form className="new-tree-form" onSubmit={submit}>
      <p className="new-tree-form-start">
        From <strong>{moveName}</strong>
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
      <SwitchOption
        label="Include earlier moves"
        hint={
          keepEarlier
            ? `Starts at move 1 and includes the moves to ${moveName}.`
            : `Starts from the position after ${moveName}.`
        }
        checked={keepEarlier}
        onChange={onKeepEarlierChange}
      />
      <RemoveLineOption
        source={source}
        keepEarlier={keepEarlier}
        checked={removeLine}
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
