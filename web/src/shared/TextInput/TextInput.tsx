import { useId, useState } from 'react';
import type { ComponentProps } from 'react';
import { InputError } from './elements/InputError/InputError';
import { InputLabel } from './elements/InputLabel/InputLabel';
import { RevealButton } from './elements/RevealButton/RevealButton';
import './TextInput.css';

type TextInputProps = Pick<
  ComponentProps<'input'>,
  'ref' | 'maxLength' | 'defaultValue' | 'placeholder' | 'spellCheck'
> & {
  label: string;
  // For a field whose surroundings already name it on screen.
  labelHidden?: boolean;
  name: string;
  type: 'email' | 'password' | 'text';
  autoComplete:
    'email' | 'current-password' | 'new-password' | 'one-time-code' | 'off';
  error?: string;
  onChange?: (value: string) => void;
};

export function TextInput({
  ref,
  label,
  labelHidden = false,
  type,
  error,
  onChange,
  ...input
}: TextInputProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="text-input">
      <InputLabel htmlFor={id} hidden={labelHidden}>
        {label}
      </InputLabel>
      <div className="text-input-control">
        <input
          ref={ref}
          id={id}
          className="text-input-field"
          name={input.name}
          type={revealed ? 'text' : type}
          autoComplete={input.autoComplete}
          maxLength={input.maxLength}
          defaultValue={input.defaultValue}
          placeholder={input.placeholder}
          spellCheck={input.spellCheck}
          aria-invalid={error ? true : undefined}
          aria-describedby={error && errorId}
          onChange={(event) => onChange?.(event.target.value)}
          required
        />
        {type === 'password' && (
          <RevealButton
            revealed={revealed}
            onToggle={() => setRevealed(!revealed)}
          />
        )}
      </div>
      <InputError id={errorId}>{error}</InputError>
    </div>
  );
}
