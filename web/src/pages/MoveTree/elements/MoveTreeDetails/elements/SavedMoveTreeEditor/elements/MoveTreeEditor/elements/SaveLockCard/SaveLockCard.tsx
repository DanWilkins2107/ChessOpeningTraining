import type { SaveLock } from '../../shared/SaveLock/SaveLock';
import { CloudIcon } from './elements/CloudIcon/CloudIcon';
import { ConflictActions } from './elements/ConflictActions/ConflictActions';
import { DevicesIcon } from './elements/DevicesIcon/DevicesIcon';
import { SaveFailedActions } from './elements/SaveFailedActions/SaveFailedActions';
import './SaveLockCard.css';

type SaveLockCardProps = {
  lock: SaveLock | undefined;
  onRetry: () => void;
  onRevert: () => void;
  onOverwrite: () => void;
  stopCountingAsUnsaved: () => void;
};

const CONTENT = {
  failed: {
    Icon: CloudIcon,
    heading: "Can't save right now",
    message:
      'You may be offline. Your latest changes are still here, so keep this page open and try again.',
  },
  conflict: {
    Icon: DevicesIcon,
    heading: 'Edited somewhere else',
    message:
      'This move tree was changed in another tab or device. Keeping your version replaces those changes.',
  },
};

export function SaveLockCard({
  lock,
  onRetry,
  onRevert,
  onOverwrite,
  stopCountingAsUnsaved,
}: SaveLockCardProps) {
  if (!lock) return null;
  const { reason, busy } = lock;
  const { Icon, heading, message } = CONTENT[reason];

  return (
    <div className="save-lock">
      <div className="save-lock-card" role="alert">
        <span className="save-lock-badge">
          <Icon className="save-lock-icon" />
        </span>
        <h2 className="save-lock-heading">{heading}</h2>
        <p className="save-lock-message">{message}</p>
        <div className="save-lock-actions">
          {reason === 'conflict' ? (
            <ConflictActions
              busy={busy}
              onOverwrite={onOverwrite}
              stopCountingAsUnsaved={stopCountingAsUnsaved}
            />
          ) : (
            <SaveFailedActions
              busy={busy}
              onRetry={onRetry}
              onRevert={onRevert}
            />
          )}
        </div>
      </div>
    </div>
  );
}
