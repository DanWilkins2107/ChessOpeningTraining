import './ToggleSwitch.css';

type ToggleSwitchProps = {
  // Names the switch by a visible <label>. Without one, pass label instead.
  id?: string;
  label?: string;
  small?: boolean;
  disabled?: boolean;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function ToggleSwitch({
  id,
  label,
  small = false,
  disabled = false,
  checked,
  onChange,
}: ToggleSwitchProps) {
  return (
    // A button, not a checkbox: in the move tree editor, the arrow keys step
    // through the moves unless an input has focus.
    <button
      type="button"
      role="switch"
      id={id}
      className={small ? 'toggle-switch toggle-switch-small' : 'toggle-switch'}
      aria-label={label}
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
    />
  );
}
