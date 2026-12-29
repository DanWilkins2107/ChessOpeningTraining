import './InputError.css';

type InputErrorProps = { id: string; children?: string };

export function InputError({ id, children }: InputErrorProps) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="input-error">
      {children}
    </p>
  );
}
