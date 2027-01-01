import { useId } from 'react';
import type { ReactNode } from 'react';
import './RadioGroup.css';

type RadioGroupProps<Value extends string> = {
  legend: string;
  options: { value: Value; label: string }[];
  value?: Value;
  disabled?: boolean;
  /** Focuses the first option when the group appears. */
  autoFocus?: boolean;
  onChange: (value: Value) => void;
  children?: ReactNode;
};

export function RadioGroup<Value extends string>({
  legend,
  options,
  value: picked,
  disabled,
  autoFocus,
  onChange,
  children,
}: RadioGroupProps<Value>) {
  const name = useId();

  return (
    <fieldset className="radio-group" disabled={disabled}>
      <legend className="radio-group-legend">{legend}</legend>
      {options.map(({ value, label }, index) => (
        <label key={value} className="radio-group-option">
          <input
            className="radio-group-radio"
            type="radio"
            name={name}
            checked={picked === value}
            autoFocus={autoFocus && index === 0}
            onChange={() => onChange(value)}
          />
          {label}
        </label>
      ))}
      {children}
    </fieldset>
  );
}
