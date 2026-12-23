import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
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
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Closing a row drops its focus to the body. Focus anywhere else means the
    // user has moved on, so it is left alone.
    if (focus && document.activeElement === document.body)
      button.current?.focus();
  }, [focus]);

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
