import type { ReactNode } from 'react';
import { useRefocus } from '../../../../../../shared/useRefocus/useRefocus';
import './CreateItemButton.css';

type CreateItemButtonProps = {
  label: string;
  expanded: boolean;
  focus: boolean;
  quiet?: boolean;
  onClick: () => void;
  children: ReactNode;
};

export function CreateItemButton({
  label,
  expanded,
  focus,
  quiet = false,
  onClick,
  children,
}: CreateItemButtonProps) {
  const button = useRefocus(focus);

  return (
    <button
      type="button"
      ref={button}
      className={
        quiet
          ? 'create-item-button create-item-button-quiet'
          : 'create-item-button'
      }
      aria-label={label}
      title={label}
      aria-expanded={expanded}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
