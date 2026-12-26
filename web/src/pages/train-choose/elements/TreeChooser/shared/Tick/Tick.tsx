import './Tick.css';

export function Tick({
  checked,
  partial = false,
  disabled = false,
  label,
  onChange,
}: {
  checked: boolean;
  partial?: boolean;
  disabled?: boolean;
  label?: string;
  onChange: () => void;
}) {
  return (
    <input
      type="checkbox"
      className="tick"
      aria-label={label}
      checked={checked}
      disabled={disabled}
      ref={(input) => {
        if (input) input.indeterminate = partial;
      }}
      onChange={onChange}
    />
  );
}
