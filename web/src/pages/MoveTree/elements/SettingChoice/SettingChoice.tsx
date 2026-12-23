import { useId } from 'react';
import './SettingChoice.css';

type SettingChoiceProps<T> = {
  label: string;
  options: T[];
  value: T;
  format?: (option: T) => string;
  onChange: (option: T) => void;
};

export function SettingChoice<T>({
  label,
  options,
  value,
  format = String,
  onChange,
}: SettingChoiceProps<T>) {
  const id = useId();

  // Buttons, not radios: the arrow keys step through the moves unless an input
  // has focus.
  return (
    <div className="setting-choice" role="group" aria-labelledby={id}>
      <span id={id} className="setting-choice-label">
        {label}
      </span>
      <div className="setting-choice-options">
        {options.map((option) => (
          <button
            key={format(option)}
            type="button"
            className="setting-choice-option"
            aria-pressed={option === value}
            onClick={() => onChange(option)}
          >
            {format(option)}
          </button>
        ))}
      </div>
    </div>
  );
}
