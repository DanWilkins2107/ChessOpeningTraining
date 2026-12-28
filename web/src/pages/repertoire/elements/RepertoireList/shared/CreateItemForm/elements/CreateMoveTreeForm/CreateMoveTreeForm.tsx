import { useEffect, useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { NAME_MAX_LENGTH } from '../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';
import { Side } from '../../../../../../../../shared/Side/Side';
import { TextInput } from '../../../../../../../../shared/TextInput/TextInput';
import { useCreateMoveTree } from '../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import { SidePicker } from '../../../../../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/EditingTools/elements/NewTreeTool/elements/NewTreeDialog/elements/NewTreeForm/elements/SidePicker/SidePicker';
import { Modal } from '../../../../../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/shared/Modal/Modal';
import { StartPositionEditor } from './elements/StartPositionEditor/StartPositionEditor';
import {
  isFen,
  NORMAL_FEN,
  tidyFen,
} from './elements/StartPositionEditor/startPosition';
import { StartPositionPreview } from './elements/StartPositionPreview/StartPositionPreview';
import { startFenError } from './elements/startFenError/startFenError';
import './CreateMoveTreeForm.css';

const STARTS = [
  { value: 'standard', label: 'Standard' },
  { value: 'custom', label: 'Set up a position' },
  { value: 'fen', label: 'Use a FEN' },
] as const;
type Start = (typeof STARTS)[number]['value'];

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
  const [start, setStart] = useState<Start>('standard');
  // Kept through a change of option, so nothing set up is lost.
  const [fen, setFen] = useState(NORMAL_FEN);
  const [typed, setTyped] = useState('');
  const [fenError, setFenError] = useState<string>();
  const { createMoveTree, pending, error } = useCreateMoveTree(onCreated);

  // On a phone, keeps the banner from covering the settings above it.
  useEffect(() => {
    if (start === 'custom' && fenError)
      dialog.current?.scrollTo({ top: dialog.current.scrollHeight });
  }, [start, fenError]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const chosen = { standard: NORMAL_FEN, custom: fen, fen: typed }[start];
    const problem = startFenError(chosen);
    setFenError(problem);
    if (problem) return;
    const startFen = tidyFen(chosen);
    createMoveTree({
      folderId,
      name,
      side,
      startFen: startFen === NORMAL_FEN ? null : startFen,
    });
  }

  function choose(next: Start) {
    if (next === 'fen') setTyped(fen === NORMAL_FEN ? '' : fen);
    setStart(next);
    setFenError(undefined);
  }

  return (
    <Modal ref={dialog} titleId={titleId} locked={pending} onClose={onCancel}>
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
          onChange={setName}
        />
        <SidePicker side={side} onChange={setSide} />
        <fieldset className="create-move-tree-start">
          <legend>Start position</legend>
          {STARTS.map(({ value, label }) => (
            <label key={value}>
              <input
                type="radio"
                name={`${titleId}start`}
                checked={start === value}
                onChange={() => choose(value)}
              />
              {label}
            </label>
          ))}
          {start === 'fen' && (
            <>
              <input
                type="text"
                className="create-move-tree-fen"
                aria-label="FEN"
                aria-invalid={fenError !== undefined}
                aria-describedby={fenError && `${titleId}fen-error`}
                placeholder="Paste a FEN"
                spellCheck={false}
                autoComplete="off"
                value={typed}
                onChange={(event) => {
                  const text = event.target.value;
                  setTyped(text);
                  setFenError(undefined);
                  if (isFen(text)) setFen(text.trim());
                }}
              />
              {fenError && (
                <p
                  id={`${titleId}fen-error`}
                  className="create-move-tree-fen-error"
                  role="alert"
                >
                  {fenError}
                </p>
              )}
            </>
          )}
        </fieldset>
        {start === 'custom' ? (
          <StartPositionEditor
            fen={fen}
            side={side}
            onChange={(next) => {
              setFen(next);
              setFenError(undefined);
            }}
          />
        ) : (
          <StartPositionPreview
            fen={start === 'fen' ? fen : NORMAL_FEN}
            side={side}
          />
        )}
        <div className="create-move-tree-footer">
          {start === 'custom' && fenError && (
            <ErrorMessage>{fenError}</ErrorMessage>
          )}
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
