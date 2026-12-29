import { useId, useState } from 'react';
import type { Ref } from 'react';
import './TextInput.css';

type TextInputProps = {
  ref?: Ref<HTMLInputElement>;
  label: string;
  // For a field whose surroundings already name it on screen.
  labelHidden?: boolean;
  name: string;
  type: 'email' | 'password' | 'text';
  autoComplete:
    'email' | 'current-password' | 'new-password' | 'one-time-code' | 'off';
  maxLength?: number;
  defaultValue?: string;
  placeholder?: string;
  spellCheck?: boolean;
  error?: string;
  onChange?: (value: string) => void;
};

export function TextInput({
  ref,
  label,
  labelHidden = false,
  name,
  type,
  autoComplete,
  maxLength,
  defaultValue,
  placeholder,
  spellCheck,
  error,
  onChange,
}: TextInputProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const [revealed, setRevealed] = useState(false);
  const revealAction = revealed ? 'Hide' : 'Show';

  return (
    <div className="text-input">
      {!labelHidden && <label htmlFor={id}>{label}</label>}
      <div className="text-input-control">
        <input
          ref={ref}
          id={id}
          className="text-input-field"
          name={name}
          type={revealed ? 'text' : type}
          autoComplete={autoComplete}
          maxLength={maxLength}
          defaultValue={defaultValue}
          placeholder={placeholder}
          spellCheck={spellCheck}
          aria-label={labelHidden ? label : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error && errorId}
          onChange={(event) => onChange?.(event.target.value)}
          required
        />
        {type === 'password' && (
          <button
            type="button"
            className="text-input-reveal"
            aria-label={`${revealAction} password`}
            onClick={() => setRevealed(!revealed)}
          >
            {revealAction}
          </button>
        )}
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-input-error">
          {error}
        </p>
      )}
    </div>
  );
}
