import { useId, useState } from 'react';
import './TextInput.css';

type TextInputProps = {
  label: string;
  name: string;
  type: 'email' | 'password' | 'text';
  autoComplete:
    'email' | 'current-password' | 'new-password' | 'one-time-code' | 'off';
  maxLength?: number;
  defaultValue?: string;
  onChange?: (value: string) => void;
};

export function TextInput({
  label,
  name,
  type,
  autoComplete,
  maxLength,
  defaultValue,
  onChange,
}: TextInputProps) {
  const id = useId();
  const [revealed, setRevealed] = useState(false);
  const revealAction = revealed ? 'Hide' : 'Show';

  return (
    <div className="text-input">
      <label htmlFor={id}>{label}</label>
      <div className="text-input-control">
        <input
          id={id}
          className="text-input-field"
          name={name}
          type={revealed ? 'text' : type}
          autoComplete={autoComplete}
          maxLength={maxLength}
          defaultValue={defaultValue}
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
    </div>
  );
}
