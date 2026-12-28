import type { FormEvent, ReactNode } from 'react';
import { CreateItemButtons } from '../../../CreateItemButtons/CreateItemButtons';
import { DialogActions } from '../../../../../../../../../../shared/DialogActions/DialogActions';
import { ErrorMessage } from '../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { NAME_MAX_LENGTH } from '../../../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';
import { TextInput } from '../../../../../../../../../../shared/TextInput/TextInput';
import './SheetForm.css';

type SheetFormProps = {
  name: string;
  pending: boolean;
  error?: string;
  onNameChange: (name: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  // Fields to show below the name.
  children?: ReactNode;
};

export function SheetForm({
  name,
  pending,
  error,
  onNameChange,
  onSubmit,
  onCancel,
  children,
}: SheetFormProps) {
  return (
    <form className="sheet-form" onSubmit={onSubmit}>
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
        <CreateItemButtons name={name} pending={pending} onCancel={onCancel} />
      </DialogActions>
    </form>
  );
}
