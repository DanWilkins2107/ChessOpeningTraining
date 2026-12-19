import './Button.css';

type ButtonProps = {
  disabled: boolean;
  variant?: 'primary' | 'danger' | 'secondary';
  onClick?: () => void;
  autoFocus?: boolean;
  children: string;
};

export function Button({
  disabled,
  variant = 'primary',
  onClick,
  autoFocus = false,
  children,
}: ButtonProps) {
  return (
    <button
      className={variant === 'primary' ? 'button' : `button button-${variant}`}
      type={onClick ? 'button' : 'submit'}
      disabled={disabled}
      onClick={onClick}
      autoFocus={autoFocus}
    >
      {children}
    </button>
  );
}
