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

  return (
    <div className="setting-choice" role="radiogroup" aria-labelledby={id}>
      <span id={id} className="setting-choice-label">
        {label}
      </span>
      <div className="setting-choice-options">
        {options.map((option) => (
          <label key={format(option)} className="setting-choice-option">
            <input
              type="radio"
              name={id}
              className="setting-choice-input"
              checked={option === value}
              onChange={() => onChange(option)}
            />
            {format(option)}
          </label>
        ))}
      </div>
    </div>
  );
}
