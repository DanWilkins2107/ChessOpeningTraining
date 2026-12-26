import { Button } from '../../../../../../../../../../shared/Button/Button';
import type { SaveLock } from '../useEditorState/elements/useAutosave/useAutosave';
import './SaveLockCard.css';

type SaveLockCardProps = {
  lock: SaveLock;
  onRetry: () => void;
  onRevert: () => void;
  onOverwrite: () => void;
};

function CloudIcon() {
  return (
    <svg viewBox="0 0 24 24" className="save-lock-icon" aria-hidden="true">
      <path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 10.5a3.8 3.8 0 0 1-.5 7.5Z" />
      <path d="M4 3.5 20 21" />
    </svg>
  );
}

function DevicesIcon() {
  return (
    <svg viewBox="0 0 24 24" className="save-lock-icon" aria-hidden="true">
      <path d="M12 17H3V5h16v3M8 20h4" />
      <rect x="15" y="11" width="6.5" height="10" rx="1.5" />
    </svg>
  );
}

export function SaveLockCard({
  lock,
  onRetry,
  onRevert,
  onOverwrite,
}: SaveLockCardProps) {
  const conflict = lock === 'conflict' || lock === 'overwriting';
  const busy = lock === 'retrying' || lock === 'overwriting';

  return (
    <div className="save-lock">
      <div className="save-lock-card" role="alert">
        <span className="save-lock-badge">
          {conflict ? <DevicesIcon /> : <CloudIcon />}
        </span>
        <h2 className="save-lock-heading">
          {conflict ? 'Edited somewhere else' : "Can't save right now"}
        </h2>
        <p className="save-lock-message">
          {conflict
            ? 'This move tree was changed in another tab or device. Keeping your version replaces those changes.'
            : 'You may be offline. Your latest changes are still here, so keep this page open and try again.'}
        </p>
        <div className="save-lock-actions">
          {conflict ? (
            <>
              <Button disabled={busy} onClick={() => window.location.reload()}>
                Load the other version
              </Button>
              <Button disabled={busy} variant="secondary" onClick={onOverwrite}>
                {busy ? 'Saving…' : 'Keep my version'}
              </Button>
            </>
          ) : (
            <>
              <Button disabled={busy} onClick={onRetry}>
                {busy ? 'Trying…' : 'Try again'}
              </Button>
              <Button disabled={busy} variant="secondary" onClick={onRevert}>
                Revert to last saved
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
