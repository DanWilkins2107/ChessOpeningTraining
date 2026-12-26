import { useEffect, useRef, useState } from 'react';
import { useBlocker } from 'react-router-dom';
import { Button } from '../../../../../../../../../../shared/Button/Button';
import type { Unsaved } from '../useEditorState/useEditorState';
import './LeaveGuard.css';

// A quicker save would only flash the dialog up.
const MIN_SAVING_MS = 500;

export function LeaveGuard({ isUnsaved, flush }: Unsaved) {
  const { state, proceed, reset } = useBlocker(isUnsaved);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (!isUnsaved()) return;
      event.preventDefault();
      // Often saved by the time the browser's own question is answered.
      void flush();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [isUnsaved, flush]);

  useEffect(() => {
    if (state !== 'blocked') return;
    let ended = false;
    const minimum = new Promise((done) => setTimeout(done, MIN_SAVING_MS));
    void Promise.all([flush(), minimum]).then(([saved]) => {
      if (ended) return;
      if (saved) proceed();
      else setFailed(true);
    });
    return () => {
      ended = true;
      setFailed(false);
    };
  }, [state, proceed, flush, attempt]);

  const open = state === 'blocked';
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={dialog}
      className="leave-guard"
      aria-labelledby="leave-guard-title"
      aria-describedby="leave-guard-detail"
      onCancel={(event) => {
        event.preventDefault();
        reset();
      }}
      // Keeps the arrow keys from stepping through the moves behind.
      onKeyDown={(event) => event.stopPropagation()}
    >
      <div className="leave-guard-content" aria-live="polite">
        <h2 id="leave-guard-title" className="leave-guard-title">
          {failed ? "Couldn't save your changes" : 'Saving your changes…'}
        </h2>
        <p id="leave-guard-detail" className="leave-guard-detail">
          {failed
            ? "Check your internet connection and try again. If you leave now, you'll lose your latest changes."
            : "You'll leave this page as soon as they're saved."}
        </p>
        <div className="leave-guard-actions">
          {failed && (
            <div className="leave-guard-retry">
              <Button
                disabled={false}
                autoFocus
                onClick={() => setAttempt(attempt + 1)}
              >
                Retry
              </Button>
            </div>
          )}
          <Button variant="secondary_danger" disabled={false} onClick={proceed}>
            Leave anyway
          </Button>
          <Button
            variant={failed ? 'secondary' : 'primary'}
            disabled={false}
            autoFocus
            onClick={reset}
          >
            Keep editing
          </Button>
        </div>
      </div>
    </dialog>
  );
}
