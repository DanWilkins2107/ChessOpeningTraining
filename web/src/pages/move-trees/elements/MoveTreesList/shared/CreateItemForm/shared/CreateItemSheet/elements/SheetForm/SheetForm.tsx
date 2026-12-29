import type { ComponentProps, FormEvent, ReactNode } from 'react';
import { NAME_MAX_LENGTH } from '../../../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';
import { SheetFooter } from './elements/SheetFooter/SheetFooter';
import { TextInput } from '../../../../../../../../../../shared/TextInput/TextInput';
import './SheetForm.css';

type SheetFormProps = ComponentProps<typeof SheetFooter> & {
  heading: ReactNode;
  onNameChange: (name: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  // Fields to show below the name.
  children?: ReactNode;
  // Beside the fields where there's room, and below them where there isn't.
  board?: ReactNode;
};

export function SheetForm({
  heading,
  onNameChange,
  onSubmit,
  children,
  board,
  ...footer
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
      <SheetFooter
        name={footer.name}
        pending={footer.pending}
        error={footer.error}
        createLabel={footer.createLabel}
        onCancel={footer.onCancel}
      />
    </form>
  );
}
