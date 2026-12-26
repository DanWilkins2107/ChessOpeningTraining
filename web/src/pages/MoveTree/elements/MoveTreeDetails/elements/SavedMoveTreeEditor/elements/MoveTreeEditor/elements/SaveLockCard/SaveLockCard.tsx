import { Button } from '../../../../../../../../../../shared/Button/Button';
import type { SaveLock } from '../useEditorState/elements/useAutosave/useAutosave';
import './SaveLockCard.css';

type SaveLockCardProps = {
  lock: SaveLock;
  onRetry: () => void;
  onRevert: () => void;
};

export function SaveLockCard({ lock, onRetry, onRevert }: SaveLockCardProps) {
  const conflict = lock === 'conflict';
  const retrying = lock === 'retrying';

  return (
    <div className="save-lock">
      <div className="save-lock-card" role="alert">
        <span className="save-lock-icon" aria-hidden="true">
          !
        </span>
        <h2 className="save-lock-heading">
          {conflict ? 'Changed elsewhere' : "Couldn't save"}
        </h2>
        <p className="save-lock-message">
          {conflict
            ? 'This move tree was edited in another tab or device. Reload to get the latest moves. Your unsaved changes here will be lost.'
            : "Your latest changes aren't saved. Check your connection and retry."}
        </p>
        <div className="save-lock-actions">
          {conflict ? (
            <Button disabled={false} onClick={() => window.location.reload()}>
              Reload
            </Button>
          ) : (
            <>
              <Button disabled={retrying} onClick={onRetry}>
                {retrying ? 'Retrying…' : 'Retry'}
              </Button>
              <button
                type="button"
                className="save-lock-revert"
                disabled={retrying}
                onClick={onRevert}
              >
                Revert to last saved
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
