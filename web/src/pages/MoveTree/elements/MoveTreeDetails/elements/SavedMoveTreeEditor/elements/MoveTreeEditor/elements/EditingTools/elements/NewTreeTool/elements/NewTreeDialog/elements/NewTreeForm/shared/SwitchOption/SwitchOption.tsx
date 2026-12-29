import { useId } from 'react';
import { ToggleSwitch } from '../../../../../../../../../../../../../../../../../../shared/ToggleSwitch/ToggleSwitch';
import './SwitchOption.css';

type SwitchOptionProps = {
  label: string;
  hint: string;
  checked: boolean;
  disabled: boolean;
  onChange: (checked: boolean) => void;
};

export function SwitchOption({
  label,
  hint,
  checked,
  disabled,
  onChange,
}: SwitchOptionProps) {
  const id = useId();
  const hintId = useId();

  return (
    <div className="switch-option">
      <label htmlFor={id} className="switch-option-label">
        {label}
      </label>
      <ToggleSwitch
        id={id}
        descriptionId={hintId}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      <p id={hintId} className="switch-option-hint">
        {hint}
      </p>
    </div>
  );
}
