import type { ReactNode, Ref } from 'react';
import './IconButton.css';

type IconButtonProps = {
  ref?: Ref<HTMLButtonElement>;
  label: string;
  title: string;
  onClick: () => void;
  children: ReactNode;
};

export function IconButton({
  ref,
  label,
  title,
  onClick,
  children,
}: IconButtonProps) {
  return (
    <button
      type="button"
      ref={ref}
      className="icon-button"
      aria-label={label}
      title={title}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
