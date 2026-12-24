import './Button.css';

const VARIANT_CLASS = {
  primary: 'button',
  danger: 'button button-danger',
  secondary: 'button button-secondary',
  'secondary-danger': 'button button-secondary-danger',
} as const;

type ButtonProps = {
  disabled: boolean;
  // Looks disabled but keeps keyboard focus. onClick still runs, so the caller
  // ignores it.
  'aria-disabled'?: boolean;
  variant?: keyof typeof VARIANT_CLASS;
  onClick?: () => void;
  autoFocus?: boolean;
  children: string;
};

export function Button({
  disabled,
  'aria-disabled': ariaDisabled,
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
      aria-disabled={ariaDisabled}
      onClick={onClick}
      autoFocus={autoFocus}
    >
      {children}
    </button>
  );
}
