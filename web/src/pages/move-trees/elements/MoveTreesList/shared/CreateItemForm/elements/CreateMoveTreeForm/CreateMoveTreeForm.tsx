import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { CreateItemSheet } from '../../shared/CreateItemSheet/CreateItemSheet';
import { Side } from '../../../../../../../../shared/Side/Side';
import type { MoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import { SidePicker } from '../../../../../../../../shared/SidePicker/SidePicker';
import { StartPositionEditor } from '../../../../../../../../shared/StartPositionEditor/StartPositionEditor';
import { StartPositionPicker } from '../../../../../../../../shared/StartPositionPicker/StartPositionPicker';
import { StartPositionPreview } from '../../../../../../../../shared/StartPositionPreview/StartPositionPreview';
import { useCreateMoveTree } from '../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import { useStartPosition } from '../../../../../../../../shared/useStartPosition/useStartPosition';

type CreateMoveTreeFormProps = {
  parentFolder: Pick<MoveTreeFolder, 'id' | 'name'> | null;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateMoveTreeForm({
  parentFolder,
  onCreated,
  onCancel,
}: CreateMoveTreeFormProps) {
  const [name, setName] = useState('');
  const [side, setSide] = useState<Side>(Side.White);
  const startPosition = useStartPosition();
  const fenInput = useRef<HTMLInputElement>(null);
  const settingUpPosition = startPosition.option === 'setup';
  const { createMoveTree, pending, error } = useCreateMoveTree(onCreated);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const dialog = event.currentTarget.closest('dialog')!;
    // Any error is on the page before the focus or scroll, so it's in view.
    if (!flushSync(startPosition.checkCanStart)) {
      if (settingUpPosition) dialog.scrollTop = dialog.scrollHeight;
      else fenInput.current?.focus();
      return;
    }
    createMoveTree({
      folderId: parentFolder?.id ?? null,
      name,
      side,
      startFen: startPosition.fenToSave(),
    });
  }

  return (
    <CreateItemSheet
      title="New move tree"
      folderName={parentFolder?.name}
      name={name}
      pending={pending}
      error={(settingUpPosition && startPosition.problem) || error}
      createLabel="Create tree"
      onNameChange={setName}
      onSubmit={submit}
      onCancel={onCancel}
      board={
        settingUpPosition ? (
          <StartPositionEditor
            fen={startPosition.shownFen}
            side={side}
            onChange={startPosition.setUp}
          />
        ) : (
          <StartPositionPreview fen={startPosition.shownFen} side={side} />
        )
      }
    >
      <SidePicker side={side} onChange={setSide} />
      <StartPositionPicker
        option={startPosition.option}
        fen={startPosition.fen}
        fenError={startPosition.problem}
        fenRef={fenInput}
        onOptionChange={startPosition.pickOption}
        onFenChange={startPosition.typeFen}
      />
    </CreateItemSheet>
  );
}
