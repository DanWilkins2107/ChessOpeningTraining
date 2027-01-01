import { ChevronIcon } from '../../../../../ChevronIcon/ChevronIcon';
import './EditStartPositionButton.css';

type EditStartPositionButtonProps = {
  onClick: () => void;
};

export function EditStartPositionButton({
  onClick,
}: EditStartPositionButtonProps) {
  return (
    <button
      type="button"
      className="edit-start-position-button"
      onClick={onClick}
    >
      Edit start position
      <ChevronIcon className="edit-start-position-chevron" />
    </button>
  );
}
