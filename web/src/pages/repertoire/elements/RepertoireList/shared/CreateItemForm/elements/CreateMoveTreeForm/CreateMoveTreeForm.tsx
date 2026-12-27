import { useState } from 'react';
import type { FormEvent, Ref } from 'react';
import { Button } from '../../../../../../../../shared/Button/Button';
import { Side } from '../../../../../../../../shared/Side/Side';
import { NameInput } from '../../../../../../../../shared/NameInput/NameInput';
import { NamingRow } from '../../../../../../../../shared/NamingRow/NamingRow';
import { IconButton } from '../../../../../../../../shared/IconButton/IconButton';
import { GearIcon } from '../../../../../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/EnginePanel/elements/GearIcon/GearIcon';
import { StartPositionModal } from './elements/StartPositionModal/StartPositionModal';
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
  const hasStartFen = startFen !== '';
  const { createMoveTree, pending, error } = useCreateMoveTree(async () => {
    setName('');
    setStartFen('');
    await onCreated();
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    createMoveTree({
      folderId,
      name,
      side,
      startFen: hasStartFen ? startFen : null,
    });
  }

  return (
    <>
      <NamingRow onSubmit={submit} error={error}>
        <SideSwitch side={side} onChange={setSide} />
        <NameInput
          ref={nameRef}
          label="Move tree name"
          value={name}
          onChange={setName}
          onCancel={onCancel}
        />
        <div className="create-move-tree-submit">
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
              onClick={() => setShowSettings(true)}
            >
              <GearIcon />
            </IconButton>
          </span>
          <Button disabled={pending || name.trim() === ''}>Create</Button>
        </div>
      </NamingRow>
      {/* Outside the form, so nothing in it submits the tree. */}
      {showSettings && (
        <StartPositionModal
          startFen={startFen}
          side={side}
          onDone={setStartFen}
          onClose={() => setShowSettings(false)}
        />
      )}
    </>
  );
}
