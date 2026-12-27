import { useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { NAME_MAX_LENGTH } from '../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';
import { Side } from '../../../../../../../../shared/Side/Side';
import { TextInput } from '../../../../../../../../shared/TextInput/TextInput';
import { useCreateMoveTree } from '../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import { GearIcon } from '../../../../../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/EnginePanel/elements/GearIcon/GearIcon';
import { SidePicker } from '../../../../../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/EditingTools/elements/NewTreeTool/elements/NewTreeDialog/elements/NewTreeForm/elements/SidePicker/SidePicker';
import { Modal } from '../../../../../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/shared/Modal/Modal';
import { StartPositionEditor } from './elements/StartPositionEditor/StartPositionEditor';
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
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState('');
  const [side, setSide] = useState<Side>(Side.White);
  const [startFen, setStartFen] = useState('');
  // The start position takes over the same modal, then hands back to the form.
  const [view, setView] = useState<'form' | 'start' | 'back'>('form');
  const { createMoveTree, pending, error } = useCreateMoveTree(onCreated);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    createMoveTree({ folderId, name, side, startFen: startFen || null });
  }

  return (
    <Modal
      ref={dialog}
      titleId={titleId}
      locked={pending || view === 'start'}
      onClose={onCancel}
    >
      {view === 'start' ? (
        <StartPositionEditor
          startFen={startFen}
          side={side}
          titleId={titleId}
          onDone={(fen) => {
            setStartFen(fen);
            setView('back');
          }}
          onClose={() => setView('back')}
        />
      ) : (
        <form className="create-move-tree" onSubmit={submit}>
          <h2 id={titleId} className="create-move-tree-title">
            New move tree
          </h2>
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
          <button
            type="button"
            className="create-move-tree-settings"
            autoFocus={view === 'back'}
            onClick={() => setView('start')}
          >
            <GearIcon />
            Additional settings
            {startFen && (
              <span className="create-move-tree-set">
                Custom start position
              </span>
            )}
          </button>
          {error && <ErrorMessage>{error}</ErrorMessage>}
          <div className="create-move-tree-buttons">
            <Button
              disabled={pending}
              variant="secondary"
              onClick={() => dialog.current?.close()}
            >
              Cancel
            </Button>
            <Button disabled={pending || name.trim() === ''}>
              Create tree
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
