import { useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { NAME_MAX_LENGTH } from '../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';
import { Side } from '../../../../../../../../shared/Side/Side';
import { TextInput } from '../../../../../../../../shared/TextInput/TextInput';
import { useCreateMoveTree } from '../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import { FolderChevron } from '../../../../../../../../shared/FolderToggle/elements/FolderChevron/FolderChevron';
import { SidePicker } from '../../../../../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/EditingTools/elements/NewTreeTool/elements/NewTreeDialog/elements/NewTreeForm/elements/SidePicker/SidePicker';
import { Modal } from '../../../../../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/shared/Modal/Modal';
import {
  NORMAL_FEN,
  StartPositionEditor,
  tidyFen,
} from './elements/StartPositionEditor/StartPositionEditor';
import { startFenError } from './elements/startFenError/startFenError';
import './CreateMoveTreeForm.css';

// Prototype switch: ?start=shown always shows the start position.
const alwaysShown = () =>
  new URLSearchParams(window.location.search).get('start') === 'shown';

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
  const [fen, setFen] = useState(NORMAL_FEN);
  const [fenError, setFenError] = useState<string>();
  const [shown] = useState(alwaysShown);
  const [open, setOpen] = useState(shown);
  const start = useRef<HTMLDivElement>(null);
  const { createMoveTree, pending, error } = useCreateMoveTree(onCreated);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problem = startFenError(fen);
    setFenError(problem);
    if (problem) {
      setOpen(true);
      return;
    }
    const startFen = tidyFen(fen);
    createMoveTree({
      folderId,
      name,
      side,
      startFen: startFen === NORMAL_FEN ? null : startFen,
    });
  }

  function toggle() {
    setOpen(!open);
    // On a phone, the board opens below the fold.
    if (!open)
      requestAnimationFrame(() =>
        start.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }),
      );
  }

  return (
    <Modal ref={dialog} titleId={titleId} locked={pending} onClose={onCancel}>
      <form
        className={
          open ? 'create-move-tree create-move-tree-open' : 'create-move-tree'
        }
        onSubmit={submit}
      >
        <h2 id={titleId} className="create-move-tree-title">
          New move tree
        </h2>
        <TextInput
          label="Name"
          name="name"
          type="text"
          autoComplete="off"
          maxLength={NAME_MAX_LENGTH}
          onChange={setName}
        />
        <SidePicker side={side} onChange={setSide} />
        <div ref={start} className="create-move-tree-start">
          <span id={`${titleId}start`}>Start position</span>
          {!shown && (
            <button
              type="button"
              className="create-move-tree-toggle"
              aria-describedby={`${titleId}start`}
              aria-expanded={open}
              onClick={toggle}
            >
              {fen === NORMAL_FEN ? 'Standard' : 'Custom'}
              <FolderChevron open={false} />
            </button>
          )}
        </div>
        {open && (
          <StartPositionEditor
            fen={fen}
            side={side}
            onChange={(next) => {
              setFen(next);
              setFenError(undefined);
            }}
          />
        )}
        <div className="create-move-tree-footer">
          {fenError && <ErrorMessage>{fenError}</ErrorMessage>}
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
        </div>
      </form>
    </Modal>
  );
}
