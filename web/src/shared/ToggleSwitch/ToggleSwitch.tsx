import './ToggleSwitch.css';

type ToggleSwitchProps = {
  id?: string;
  label?: string;
  descriptionId?: string;
  small?: boolean;
  disabled?: boolean;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function ToggleSwitch({
  id,
  label,
  descriptionId,
  small = false,
  disabled = false,
  checked,
  onChange,
}: ToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      id={id}
      className={small ? 'toggle-switch toggle-switch-small' : 'toggle-switch'}
      aria-label={label}
      aria-describedby={descriptionId}
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
    />
  );
}
