import { ChevronIcon } from '../../../../../../../../../../../../shared/ChevronIcon/ChevronIcon';
import './EditingToolsToggle.css';

type EditingToolsToggleProps = {
  open: boolean;
  onToggle: () => void;
};

export function EditingToolsToggle({
  open,
  onToggle,
}: EditingToolsToggleProps) {
  return (
    <button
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
