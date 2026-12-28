import { BackIcon } from './elements/BackIcon/BackIcon';
import { ForwardIcon } from './elements/ForwardIcon/ForwardIcon';
import { ToEndIcon } from './elements/ToEndIcon/ToEndIcon';
import { ToStartIcon } from './elements/ToStartIcon/ToStartIcon';
import './MoveNavButtons.css';

/** A button with nothing to do is disabled. */
type MoveNavButtonsProps = {
  onToStart?: () => void;
  onBack?: () => void;
  onForward?: () => void;
  onToEnd?: () => void;
};

export function MoveNavButtons({
  onToStart,
  onBack,
  onForward,
  onToEnd,
}: MoveNavButtonsProps) {
  const buttons = [
    { label: 'To start', Icon: ToStartIcon, onClick: onToStart },
    { label: 'Back', Icon: BackIcon, onClick: onBack },
    { label: 'Forward', Icon: ForwardIcon, onClick: onForward },
    { label: 'To end', Icon: ToEndIcon, onClick: onToEnd },
  ];

  return (
    <div className="move-nav" role="group" aria-label="Move navigation">
      {buttons.map(({ label, Icon, onClick }) => (
        <button
          key={label}
          type="button"
          className="move-nav-button"
          aria-label={label}
          onClick={onClick}
          disabled={!onClick}
        >
          <Icon className="move-nav-icon" />
        </button>
      ))}
    </div>
  );
}
