import type { ReactNode } from 'react';
import { useRefocus } from '../../../../../../shared/useRefocus/useRefocus';
import './MoveTreesAction.css';

type MoveTreesActionProps = {
  label: string;
  expanded: boolean;
  focus: boolean;
  quiet?: boolean;
  onClick: () => void;
  children: ReactNode;
};

export function MoveTreesAction({
  label,
  expanded,
  focus,
  quiet = false,
  onClick,
  children,
}: MoveTreesActionProps) {
  const button = useRefocus(focus);

  return (
    <button
      type="button"
      ref={button}
      className={
        quiet
          ? 'move-trees-action move-trees-action-quiet'
          : 'move-trees-action'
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
