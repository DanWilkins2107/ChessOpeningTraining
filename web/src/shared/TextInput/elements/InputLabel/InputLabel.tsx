import './InputLabel.css';

type InputLabelProps = { htmlFor: string; hidden: boolean; children: string };

export function InputLabel({ htmlFor, hidden, children }: InputLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={hidden ? 'input-label-hidden' : undefined}
    >
      {children}
    </label>
  );
}
