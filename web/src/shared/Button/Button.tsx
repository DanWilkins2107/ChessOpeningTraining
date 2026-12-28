import type { Ref } from 'react';
import './Button.css';

const VARIANT_CLASS = {
  primary: 'button',
  danger: 'button button-danger',
  secondary: 'button button-secondary',
  secondary_danger: 'button button-secondary-danger',
} as const;

type ButtonProps = {
  ref?: Ref<HTMLButtonElement>;
  disabled: boolean;
  // For a button that turns off just after it's pressed: disabled would drop
  // keyboard focus. Looks the same, but onClick still runs, so the caller
  // ignores it.
  'aria-disabled'?: boolean;
  variant?: keyof typeof VARIANT_CLASS;
  onClick?: () => void;
  autoFocus?: boolean;
  children: string;
};

export function Button({
  ref,
  disabled,
  'aria-disabled': ariaDisabled,
  variant = 'primary',
  onClick,
  autoFocus = false,
  children,
}: ButtonProps) {
  return (
    <button
      ref={ref}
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
