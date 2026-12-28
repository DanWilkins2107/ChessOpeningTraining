import { useId, useRef } from 'react';
import type { ComponentProps } from 'react';
import { Modal } from '../../../../../../../../shared/Modal/Modal';
import { SheetFolder } from './elements/SheetFolder/SheetFolder';
import { SheetForm } from './elements/SheetForm/SheetForm';
import './CreateItemSheet.css';

type CreateItemSheetProps = ComponentProps<typeof SheetForm> & {
  title: string;
  folderName?: string;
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
  const folderLineId = useId();
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <Modal
      ref={dialog}
      titleId={titleId}
      // Ignored by browsers when there's no folder to name.
      detailId={folderLineId}
      locked={pending}
      onClose={onCancel}
    >
      <h2 id={titleId} className="create-item-sheet-title">
        {title}
      </h2>
      <SheetFolder id={folderLineId} name={folderName} />
      <SheetForm
        name={name}
        pending={pending}
        error={error}
        onNameChange={onNameChange}
        onSubmit={onSubmit}
        // Closed rather than just unmounted, so focus returns to the button
        // that opened it.
        onCancel={() => dialog.current?.close()}
      >
        {children}
      </SheetForm>
    </Modal>
  );
}
