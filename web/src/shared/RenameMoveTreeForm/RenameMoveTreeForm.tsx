import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../Button/Button';
import { CloseIcon } from './elements/CloseIcon/CloseIcon';
import { ErrorMessage } from '../ErrorMessage/ErrorMessage';
import { IconButton } from '../IconButton/IconButton';
import { NameInput } from '../NameInput/NameInput';
import { PawnTile } from '../PawnTile/PawnTile';
import type { Side } from '../Side/Side';
import { useRenameMoveTree } from './elements/useRenameMoveTree/useRenameMoveTree';
import './RenameMoveTreeForm.css';

type RenameMoveTreeFormProps = {
  id: string;
  name: string;
  // Given for a repertoire row, which shows its pawn on a tinted background.
  side?: Side;
  onRenamed: () => Promise<unknown>;
  onClose: () => void;
};

// Outside the component, so it runs on opening only, not every render.
const selectText = (input: HTMLInputElement | null) => input?.select();

export function RenameMoveTreeForm({
  id,
  name: current,
  side,
  onRenamed,
  onClose,
}: RenameMoveTreeFormProps) {
  const [name, setName] = useState(current);
  const { renameMoveTree, pending, error } = useRenameMoveTree(id, onRenamed);
  const trimmed = name.trim();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (trimmed === current) onClose();
    // On the call, so a save that outlives this form can't close a later one.
    else renameMoveTree(trimmed, { onSuccess: onClose });
  }

  return (
    <form
      className={side ? 'rename-form rename-form-row' : 'rename-form'}
      onSubmit={submit}
    >
      <div className="rename-form-fields">
        {side && (
          <span className="rename-form-tile">
            <PawnTile side={side} />
          </span>
        )}
        <NameInput
          ref={selectText}
          label="Move tree name"
          value={name}
          onChange={setName}
          onCancel={onClose}
        />
        <Button disabled={pending || trimmed === ''}>Save</Button>
        <IconButton label="Cancel rename" title="Cancel" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </div>
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </form>
  );
}
