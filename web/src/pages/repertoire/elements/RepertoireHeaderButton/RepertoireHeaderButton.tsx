import type { ReactNode, RefObject } from 'react';
import './RepertoireHeaderButton.css';

type RepertoireHeaderButtonProps = {
  label: string;
  expanded: boolean;
  ref: RefObject<HTMLButtonElement | null>;
  onClick: () => void;
  children: ReactNode;
};

export function RepertoireHeaderButton({
  label,
  expanded,
  ref,
  onClick,
  children,
}: RepertoireHeaderButtonProps) {
  return (
    <button
      type="button"
      ref={ref}
      className="repertoire-header-button"
      aria-label={label}
      title={label}
      aria-expanded={expanded}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
