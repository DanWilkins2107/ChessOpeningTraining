import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { CreateItemSheet } from '../../shared/CreateItemSheet/CreateItemSheet';
import { Side } from '../../../../../../../../shared/Side/Side';
import type { MoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import { SidePicker } from '../../../../../../../../shared/SidePicker/SidePicker';
import { StartPositionPicker } from './elements/StartPositionPicker/StartPositionPicker';
import { StartPositionPreview } from './elements/StartPositionPreview/StartPositionPreview';
import { useCreateMoveTree } from '../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import { useStartPosition } from './elements/useStartPosition/useStartPosition';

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
  const start = useStartPosition();
  const fenInput = useRef<HTMLInputElement>(null);
  const { createMoveTree, pending, error } = useCreateMoveTree(onCreated);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Any error is on the page before the focus, so both scroll into view.
    if (!flushSync(start.check)) {
      fenInput.current?.focus();
      return;
    }
    createMoveTree({
      folderId: parentFolder?.id ?? null,
      name,
      side,
      startFen: start.startFen(),
    });
  }

  return (
    <CreateItemSheet
      title="New move tree"
      folderName={parentFolder?.name}
      name={name}
      pending={pending}
      error={error}
      createLabel="Create tree"
      onNameChange={setName}
      onSubmit={submit}
      onCancel={onCancel}
      board={<StartPositionPreview fen={start.shownFen} side={side} />}
    >
      <SidePicker side={side} onChange={setSide} />
      <StartPositionPicker
        option={start.option}
        fen={start.fen}
        fenError={start.fenError}
        fenRef={fenInput}
        onOptionChange={start.pickOption}
        onFenChange={start.typeFen}
      />
    </CreateItemSheet>
  );
}
