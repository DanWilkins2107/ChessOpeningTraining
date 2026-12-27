import { useId, useRef } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { Button } from '../../../../../../../../shared/Button/Button';
import { DialogActions } from '../../../../../../../../shared/DialogActions/DialogActions';
import { ErrorMessage } from '../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { Modal } from '../../../../../../../../shared/Modal/Modal';
import { NAME_MAX_LENGTH } from '../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';
import { TextInput } from '../../../../../../../../shared/TextInput/TextInput';
import './CreateItemSheet.css';

type CreateItemSheetProps = {
  title: string;
  folderName?: string;
  name: string;
  pending: boolean;
  error?: string;
  onNameChange: (name: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  // Fields to show below the name.
  children?: ReactNode;
};

export function CreateItemSheet({
  title,
  folderName,
  name,
  pending,
  error,
  onNameChange,
  onSubmit,
  onCancel,
  children,
}: CreateItemSheetProps) {
  const titleId = useId();
  const folderId = useId();
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <Modal
      ref={dialog}
      titleId={titleId}
      detailId={folderName && folderId}
      locked={pending}
      onClose={onCancel}
    >
      <h2 id={titleId} className="create-item-sheet-title">
        {title}
      </h2>
      <form className="create-item-sheet-form" onSubmit={onSubmit}>
        {folderName && (
          <p id={folderId} className="create-item-sheet-folder">
            In <strong>{folderName}</strong>
          </p>
        )}
        <TextInput
          label="Name"
          name="name"
          type="text"
          autoComplete="off"
          maxLength={NAME_MAX_LENGTH}
          onChange={onNameChange}
        />
        {children}
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <DialogActions>
          <Button
            disabled={pending}
            variant="secondary"
            // Closed rather than just unmounted, so focus returns to the button
            // that opened it.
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
