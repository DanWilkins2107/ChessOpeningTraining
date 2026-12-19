import '../NamingRow/NamingRow.css';

const NAME_MAX_LENGTH = 100;

type NameInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onCancel: () => void;
};

// The name field of an inline naming row. Escape cancels the row.
export function NameInput({
  label,
  value,
  onChange,
  onCancel,
}: NameInputProps) {
  return (
    <input
      className="naming-row-name"
      aria-label={label}
      type="text"
      autoComplete="off"
      autoFocus
      maxLength={NAME_MAX_LENGTH}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onCancel();
      }}
      required
    />
  );
}
