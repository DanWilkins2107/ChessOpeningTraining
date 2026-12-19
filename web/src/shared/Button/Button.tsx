import './Button.css';

const VARIANT_CLASS = {
  primary: 'button',
  danger: 'button button-danger',
  secondary: 'button button-secondary',
} as const;

type ButtonProps = {
  disabled: boolean;
  variant?: keyof typeof VARIANT_CLASS;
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
      className={VARIANT_CLASS[variant]}
      type={onClick ? 'button' : 'submit'}
      disabled={disabled}
      onClick={onClick}
      autoFocus={autoFocus}
    >
      {children}
    </button>
  );
}
