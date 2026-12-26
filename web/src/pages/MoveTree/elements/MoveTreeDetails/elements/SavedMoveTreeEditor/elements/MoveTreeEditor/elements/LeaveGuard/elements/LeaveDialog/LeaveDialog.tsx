import { useEffect, useRef, useState } from 'react';
import { Button } from '../../../../../../../../../../../../shared/Button/Button';
import type { SaveResult } from '../../../../shared/SaveResult/SaveResult';
import { MIN_SAVING_MS } from './LeaveDialog.constants';
import './LeaveDialog.css';

const TEXT = {
  saving: {
    title: 'Saving your changes…',
    detail: "You'll leave this page as soon as they're saved.",
  },
  failed: {
    title: "Couldn't save your changes",
    detail:
      "Check your internet connection and try again. If you leave now, you'll lose your latest changes.",
  },
  conflict: {
    title: 'Edited somewhere else',
    detail:
      "This move tree was changed in another tab or device, so your latest changes can't be saved. If you leave now, you'll lose them.",
  },
};

type LeaveDialogProps = {
  saveNow: () => Promise<SaveResult>;
  onLeave: () => void;
  onStay: () => void;
};

export function LeaveDialog({ saveNow, onLeave, onStay }: LeaveDialogProps) {
  const [status, setStatus] = useState<keyof typeof TEXT>('saving');
  const [attempt, setAttempt] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);
  const keepEditing = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    dialog.current!.showModal();
    // Opening focuses the first button, Leave anyway, whatever has autoFocus.
    keepEditing.current!.focus();
  }, []);

  useEffect(() => {
    let ended = false;
    const minimum = new Promise((done) => setTimeout(done, MIN_SAVING_MS));
    void Promise.all([saveNow(), minimum]).then(([result]) => {
      if (ended) return;
      if (result === 'saved') onLeave();
      else setStatus(result);
    });
    return () => {
      ended = true;
    };
  }, [saveNow, onLeave, attempt]);

  const retry = () => {
    setStatus('saving');
    setAttempt(attempt + 1);
  };

  const { title, detail } = TEXT[status];
  const canRetry = status === 'failed';

  return (
    <dialog
      ref={dialog}
      className="leave-dialog"
      aria-labelledby="leave-dialog-title"
      aria-describedby="leave-dialog-detail"
      onClose={onStay}
      // Keeps the arrow keys from stepping through the moves behind.
      onKeyDown={(event) => event.stopPropagation()}
    >
      <div className="leave-dialog-content" aria-live="polite">
        <h2 id="leave-dialog-title" className="leave-dialog-title">
          {title}
        </h2>
        <p id="leave-dialog-detail" className="leave-dialog-detail">
          {detail}
        </p>
        {/* Keyed so that each status focuses its own main button. */}
        <div key={status} className="leave-dialog-actions">
          {canRetry && (
            <div className="leave-dialog-retry">
              <Button disabled={false} autoFocus onClick={retry}>
                Retry
              </Button>
            </div>
          )}
          <Button variant="secondary_danger" disabled={false} onClick={onLeave}>
            Leave anyway
          </Button>
          <Button
            ref={keepEditing}
            variant={canRetry ? 'secondary' : 'primary'}
            disabled={false}
            autoFocus={!canRetry}
            onClick={onStay}
          >
            Keep editing
          </Button>
        </div>
      </div>
    </dialog>
  );
}
