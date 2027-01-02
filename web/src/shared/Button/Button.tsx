import type { Ref } from 'react';
import './Button.css';

type ButtonProps = {
  ref?: Ref<HTMLButtonElement>;
  disabled: boolean;
  // For a button that turns off just after it's pressed: disabled would drop
  // keyboard focus. Looks the same, but onClick still runs, so the caller
  // ignores it.
  'aria-disabled'?: boolean;
  variant?: 'primary' | 'danger' | 'secondary' | 'secondary_danger';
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
  const className = {
    primary: 'button',
    danger: 'button button-danger',
    secondary: 'button button-secondary',
    secondary_danger: 'button button-secondary-danger',
  }[variant];

  return (
    <button
      ref={ref}
      className={className}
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
