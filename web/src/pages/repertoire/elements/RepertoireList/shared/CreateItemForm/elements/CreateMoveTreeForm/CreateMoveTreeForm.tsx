import { useState } from 'react';
import type { FormEvent, Ref } from 'react';
import { Button } from '../../../../../../../../shared/Button/Button';
import { Side } from '../../../../../../../../shared/Side/Side';
import { NameInput } from '../../../../../../../../shared/NameInput/NameInput';
import { NamingRow } from '../../../../../../../../shared/NamingRow/NamingRow';
import { ErrorMessage } from '../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { IconButton } from '../../../../../../../../shared/IconButton/IconButton';
import { GearIcon } from '../../../../../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/EnginePanel/elements/GearIcon/GearIcon';
import { startFenError } from './elements/startFenError/startFenError';
import { SideSwitch } from './elements/SideSwitch/SideSwitch';
import { useCreateMoveTree } from '../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import './CreateMoveTreeForm.css';

type CreateMoveTreeFormProps = {
  folderId: string | null;
  nameRef?: Ref<HTMLInputElement>;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateMoveTreeForm({
  folderId,
  nameRef,
  onCreated,
  onCancel,
}: CreateMoveTreeFormProps) {
  const [name, setName] = useState('');
  const [side, setSide] = useState<Side>(Side.White);
  const [startFen, setStartFen] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [checkFen, setCheckFen] = useState(false);
  const fenError = startFenError(startFen);
  const hasStartFen = startFen.trim() !== '';
  const { createMoveTree, pending, error } = useCreateMoveTree(async () => {
    setName('');
    setStartFen('');
    setShowSettings(false);
    await onCreated();
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (fenError) {
      setCheckFen(true);
      setShowSettings(true);
      return;
    }
    createMoveTree({
      folderId,
      name,
      side,
      startFen: hasStartFen ? startFen.trim() : null,
    });
  }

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
      <span
        className={
          hasStartFen
            ? 'create-move-tree-cog create-move-tree-cog-set'
            : 'create-move-tree-cog'
        }
      >
        <IconButton
          label="Additional settings"
          title="Additional settings"
          expanded={showSettings}
          onClick={() => setShowSettings(!showSettings)}
        >
          <GearIcon />
        </IconButton>
      </span>
      {showSettings && (
        <div className="create-move-tree-settings">
          <label
            className="create-move-tree-fen-label"
            htmlFor="create-move-tree-fen"
          >
            Start position (FEN)
          </label>
          <input
            id="create-move-tree-fen"
            className="create-move-tree-fen"
            type="text"
            autoComplete="off"
            spellCheck={false}
            placeholder="Normal start position"
            aria-invalid={checkFen && fenError !== undefined}
            value={startFen}
            onChange={(event) => {
              setStartFen(event.target.value);
              setCheckFen(false);
            }}
            onBlur={() => setCheckFen(true)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') onCancel();
            }}
          />
          {checkFen && fenError && <ErrorMessage>{fenError}</ErrorMessage>}
        </div>
      )}
      <div className="create-move-tree-submit">
        <Button disabled={pending || name.trim() === ''}>Create</Button>
      </div>
    </NamingRow>
  );
}
