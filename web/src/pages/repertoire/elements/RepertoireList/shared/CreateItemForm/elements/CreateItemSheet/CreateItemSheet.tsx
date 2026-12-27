import { useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { NAME_MAX_LENGTH } from '../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';
import { Side } from '../../../../../../../../shared/Side/Side';
import { TextInput } from '../../../../../../../../shared/TextInput/TextInput';
import { useCreateMoveTree } from '../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import { supabase } from '../../../../../../../../supabase';
import { Modal } from '../../../../../../../../pages/MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/shared/Modal/Modal';
import { DialogActions } from '../../../../../../../../pages/MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/EditingTools/elements/NewTreeTool/elements/NewTreeDialog/shared/DialogActions/DialogActions';
import { SidePicker } from '../../../../../../../../pages/MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/EditingTools/elements/NewTreeTool/elements/NewTreeDialog/elements/NewTreeForm/elements/SidePicker/SidePicker';
import { createFolderErrorMessage } from '../CreateFolderForm/elements/createFolderErrorMessage/createFolderErrorMessage';
import type { NamedItem } from '../../../NamedItem/NamedItem';
import './CreateItemSheet.css';

type CreateItemSheetProps = {
  item: NamedItem;
  folderId: string | null;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateItemSheet({
  item,
  folderId,
  onCreated,
  onCancel,
}: CreateItemSheetProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState('');
  const [side, setSide] = useState<Side>(Side.White);
  const [folderPending, setFolderPending] = useState(false);
  const [folderError, setFolderError] = useState<string>();
  const moveTree = useCreateMoveTree(async () => onCreated());
  const pending = moveTree.pending || folderPending;
  const error = moveTree.error ?? folderError;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (item === 'moveTree') {
      moveTree.createMoveTree({ folderId, name, side });
      return;
    }
    setFolderPending(true);
    const { error } = await supabase
      .from('folders')
      .insert({ parent_id: folderId, name: name.trim() });
    setFolderPending(false);
    if (error) setFolderError(createFolderErrorMessage(error));
    else await onCreated();
  }

  return (
    <Modal ref={dialog} titleId={titleId} locked={pending} onClose={onCancel}>
      <h2 id={titleId} className="create-item-sheet-title">
        {item === 'moveTree' ? 'New move tree' : 'New folder'}
      </h2>
      <form className="create-item-sheet-form" onSubmit={submit}>
        <TextInput
          label="Name"
          name="name"
          type="text"
          autoComplete="off"
          maxLength={NAME_MAX_LENGTH}
          onChange={setName}
        />
        {item === 'moveTree' && <SidePicker side={side} onChange={setSide} />}
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <DialogActions>
          <Button
            disabled={pending}
            variant="secondary"
            onClick={() => dialog.current?.close()}
          >
            Cancel
          </Button>
          <Button disabled={pending || name.trim() === ''}>Create</Button>
        </DialogActions>
      </form>
    </Modal>
  );
}
