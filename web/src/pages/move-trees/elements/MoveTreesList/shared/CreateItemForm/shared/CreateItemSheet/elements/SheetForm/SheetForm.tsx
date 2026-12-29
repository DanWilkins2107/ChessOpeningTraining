import type { FormEvent, ReactNode } from 'react';
import { CreateItemButtons } from '../../../CreateItemButtons/CreateItemButtons';
import { DialogActions } from '../../../../../../../../../../shared/DialogActions/DialogActions';
import { ErrorMessage } from '../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { NAME_MAX_LENGTH } from '../../../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';
import { TextInput } from '../../../../../../../../../../shared/TextInput/TextInput';
import './SheetForm.css';

type SheetFormProps = {
  heading: ReactNode;
  name: string;
  pending: boolean;
  error?: string;
  createLabel?: string;
  onNameChange: (name: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  // Fields to show below the name.
  children?: ReactNode;
  // Beside the fields where there's room, and below them where there isn't.
  board?: ReactNode;
};

export function SheetForm({
  heading,
  name,
  pending,
  error,
  createLabel,
  onNameChange,
  onSubmit,
  onCancel,
  children,
  board,
}: SheetFormProps) {
  return (
    <form
      className={board ? 'sheet-form sheet-form-with-board' : 'sheet-form'}
      // Each form says what's wrong itself, and Create waits for a name.
      noValidate
      onSubmit={onSubmit}
    >
      <div className="sheet-form-fields">
        {heading}
        <TextInput
          label="Name"
          name="name"
          type="text"
          autoComplete="off"
          maxLength={NAME_MAX_LENGTH}
          onChange={onNameChange}
        />
        {children}
      </div>
      {board && <div className="sheet-form-board">{board}</div>}
      <div className="sheet-form-footer">
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <DialogActions>
          <CreateItemButtons
            name={name}
            pending={pending}
            createLabel={createLabel}
            onCancel={onCancel}
          />
        </DialogActions>
      </div>
    </form>
  );
}
