import type { RefObject } from 'react';
import { ChevronIcon } from '../../../../../../../../../../../../shared/ChevronIcon/ChevronIcon';
import './EditingToolsToggle.css';

type EditingToolsToggleProps = {
  open: boolean;
  onToggle: () => void;
  buttonRef?: RefObject<HTMLButtonElement | null>;
};

export function EditingToolsToggle({
  open,
  onToggle,
  buttonRef,
}: EditingToolsToggleProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      className="editing-tools-toggle"
      aria-expanded={open}
      onClick={onToggle}
    >
      Editing tools
      <ChevronIcon className="editing-tools-chevron" />
    </button>
  );
}
