import type { ReactNode } from 'react';
import { useRefocus } from '../../../../../../shared/useRefocus/useRefocus';
import './RepertoireAction.css';

type RepertoireActionProps = {
  label: string;
  expanded: boolean;
  focus: boolean;
  quiet?: boolean;
  onClick: () => void;
  children: ReactNode;
};

export function RepertoireAction({
  label,
  expanded,
  focus,
  quiet = false,
  onClick,
  children,
}: RepertoireActionProps) {
  const button = useRefocus(focus);

  return (
    <button
      type="button"
      ref={button}
      className={
        quiet
          ? 'repertoire-action repertoire-action-quiet'
          : 'repertoire-action'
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
