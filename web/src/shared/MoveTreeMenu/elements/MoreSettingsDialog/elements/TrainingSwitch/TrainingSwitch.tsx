import { useId } from 'react';
import { ToggleSwitch } from '../../../../../ToggleSwitch/ToggleSwitch';
import './TrainingSwitch.css';

type TrainingSwitchProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function TrainingSwitch({
  label,
  checked,
  onChange,
}: TrainingSwitchProps) {
  const id = useId();

  return (
    <div className="training-switch">
      <label htmlFor={id} className="training-switch-label">
        {label}
      </label>
      <ToggleSwitch id={id} checked={checked} onChange={onChange} />
    </div>
  );
}
