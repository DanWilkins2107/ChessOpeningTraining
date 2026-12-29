import { useId, useRef } from 'react';
import type { ComponentProps } from 'react';
import { Modal } from '../../../../../../../../shared/Modal/Modal';
import { SheetFolder } from './elements/SheetFolder/SheetFolder';
import { SheetForm } from './elements/SheetForm/SheetForm';
import './CreateItemSheet.css';

type CreateItemSheetProps = Omit<
  ComponentProps<typeof SheetForm>,
  'heading'
> & {
  title: string;
  folderName?: string;
};

export function CreateItemSheet({
  title,
  folderName,
  onCancel,
  ...form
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
      locked={form.pending}
      wide={form.board !== undefined}
      onClose={onCancel}
    >
      <SheetForm
        heading={
          <>
            <h2 id={titleId} className="create-item-sheet-title">
              {title}
            </h2>
            <SheetFolder id={folderLineId} name={folderName} />
          </>
        }
        name={form.name}
        pending={form.pending}
        error={form.error}
        createLabel={form.createLabel}
        board={form.board}
        onNameChange={form.onNameChange}
        onSubmit={form.onSubmit}
        // Closed rather than just unmounted, so focus returns to the button
        // that opened it.
        onCancel={() => dialog.current?.close()}
      >
        {form.children}
      </SheetForm>
    </Modal>
  );
}
