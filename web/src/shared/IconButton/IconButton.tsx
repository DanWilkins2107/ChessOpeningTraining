import type { ReactNode, Ref } from 'react';
import './IconButton.css';

type IconButtonProps = {
  ref?: Ref<HTMLButtonElement>;
  label: string;
  title?: string;
  expanded?: boolean;
  onClick: () => void;
  children: ReactNode;
};

export function IconButton({
  ref,
  label,
  title,
  expanded,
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
      aria-expanded={expanded}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
