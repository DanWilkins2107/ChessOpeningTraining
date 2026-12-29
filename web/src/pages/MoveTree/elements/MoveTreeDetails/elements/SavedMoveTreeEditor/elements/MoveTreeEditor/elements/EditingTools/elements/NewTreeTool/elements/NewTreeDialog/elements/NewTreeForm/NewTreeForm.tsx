import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../../../../../../../../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../../../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { NAME_MAX_LENGTH } from '../../../../../../../../../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';
import { TextInput } from '../../../../../../../../../../../../../../../../shared/TextInput/TextInput';
import type { useCreateMoveTree } from '../../../../../../../../../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import { EarlierMovesOption } from './elements/EarlierMovesOption/EarlierMovesOption';
import { DialogActions } from '../../../../../../../../../../../../../../../../shared/DialogActions/DialogActions';
import { SidePicker } from '../../../../../../../../../../../../../../../../shared/SidePicker/SidePicker';
import { RemoveFromExistingTreeOption } from './elements/RemoveFromExistingTreeOption/RemoveFromExistingTreeOption';
import { lineMoveName } from '../../shared/lineMoveName/lineMoveName';
import { newTreeName } from './elements/newTreeName/newTreeName';
import { newTreeStartFenAndMoves } from './elements/newTreeStartFenAndMoves/newTreeStartFenAndMoves';
import type { NewTreeOptions } from '../../shared/NewTreeOptions/NewTreeOptions';
import type { SourceTree } from '../../../../shared/SourceTree/SourceTree';
import './NewTreeForm.css';

type NewTreeFormProps = ReturnType<typeof useCreateMoveTree> & {
  source: SourceTree;
  options: NewTreeOptions;
  onOptionsChange: (options: NewTreeOptions) => void;
  onCancel: () => void;
};

export function NewTreeForm({
  source,
  createMoveTree,
  pending,
  error,
  options,
  onOptionsChange,
  onCancel,
}: NewTreeFormProps) {
  const moveName = lineMoveName(source.line, source.startFen);
  const [name, setName] = useState(newTreeName(source.name, moveName));
  const [side, setSide] = useState(source.side);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    createMoveTree({
      folderId: source.folderId,
      name,
      side,
      ...newTreeStartFenAndMoves(source, options),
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
      <EarlierMovesOption
        source={source}
        checked={options.includeEarlierMoves}
        disabled={pending}
        onChange={(includeEarlierMoves) =>
          onOptionsChange({ ...options, includeEarlierMoves })
        }
      />
      <RemoveFromExistingTreeOption
        source={source}
        includeEarlierMoves={options.includeEarlierMoves}
        checked={options.removeFromExistingTree}
        disabled={pending}
        onChange={(removeFromExistingTree) =>
          onOptionsChange({ ...options, removeFromExistingTree })
        }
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
