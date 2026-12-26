import { useId } from 'react';
import { ToggleSwitch } from '../../../../../../../../../../../../../../../../../../shared/ToggleSwitch/ToggleSwitch';
import './SwitchOption.css';

type SwitchOptionProps = {
  label: string;
  hint: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function SwitchOption({
  label,
  hint,
  checked,
  onChange,
}: SwitchOptionProps) {
  const id = useId();
  return (
    <div className="switch-option">
      <label htmlFor={id} className="switch-option-label">
        {label}
      </label>
      <ToggleSwitch id={id} checked={checked} onChange={onChange} />
      <p className="switch-option-hint">{hint}</p>
    </div>
  );
}
