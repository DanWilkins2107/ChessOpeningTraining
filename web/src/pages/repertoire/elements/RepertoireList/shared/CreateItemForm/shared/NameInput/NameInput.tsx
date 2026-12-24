import type { Ref } from 'react';
import { NAME_MAX_LENGTH } from '../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';
import './NameInput.css';

type NameInputProps = {
  ref?: Ref<HTMLInputElement>;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onCancel: () => void;
};

export function NameInput({
  ref,
  label,
  value,
  onChange,
  onCancel,
}: NameInputProps) {
  return (
    <input
      ref={ref}
      className="name-input"
      aria-label={label}
      type="text"
      autoComplete="off"
      autoFocus
      maxLength={NAME_MAX_LENGTH}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onCancel();
      }}
      required
    />
  );
}
