import { Button } from '../../../../../../shared/Button/Button';
import { CloudIcon } from '../../../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/SaveLockCard/elements/CloudIcon/CloudIcon';
import '../../../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/SaveLockCard/SaveLockCard.css';

type SaveFailedCardProps = { busy: boolean; onRetry: () => void };

export function SaveFailedCard({ busy, onRetry }: SaveFailedCardProps) {
  return (
    <div className="save-lock">
      <div className="save-lock-card" role="alert">
        <span className="save-lock-badge">
          <CloudIcon className="save-lock-icon" />
        </span>
        <h2 className="save-lock-heading">Can't save right now</h2>
        <p className="save-lock-message">
          You may be offline. Your latest answers are still here, so keep this
          page open and try again.
        </p>
        <div className="save-lock-actions">
          <Button
            disabled={false}
            aria-disabled={busy}
            onClick={() => {
              if (!busy) onRetry();
            }}
          >
            {busy ? 'Trying…' : 'Try again'}
          </Button>
        </div>
      </div>
    </div>
  );
}
