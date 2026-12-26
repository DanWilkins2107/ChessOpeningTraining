import { useEffect, useRef, useState } from 'react';
import { useBlocker } from 'react-router-dom';
import { Button } from '../../../../../../../../../../shared/Button/Button';
import type { Unsaved } from '../useEditorState/useEditorState';
import './LeaveGuard.css';

// Most saves finish sooner, so leaving usually shows nothing.
const SHOW_SAVING_AFTER_MS = 500;

export function LeaveGuard({ isUnsaved, flush }: Unsaved) {
  const { state, proceed, reset } = useBlocker(isUnsaved);
  const [shown, setShown] = useState<'saving' | 'failed'>();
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
    const timer = setTimeout(() => setShown('saving'), SHOW_SAVING_AFTER_MS);
    void flush().then((saved) => {
      if (ended) return;
      clearTimeout(timer);
      if (saved) proceed();
      else setShown('failed');
    });
    return () => {
      ended = true;
      clearTimeout(timer);
      setShown(undefined);
    };
  }, [state, proceed, flush]);

  const open = state === 'blocked' && shown !== undefined;
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  if (!open) return null;
  const saving = shown === 'saving';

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
          {saving ? 'Saving your changes…' : 'Leave without saving?'}
        </h2>
        <p id="leave-guard-detail" className="leave-guard-detail">
          {saving
            ? "You'll leave this page as soon as they're saved."
            : "Your latest changes couldn't be saved. If you leave now, you'll lose them."}
        </p>
        <div className="leave-guard-actions">
          <Button variant="secondary_danger" disabled={false} onClick={proceed}>
            Leave anyway
          </Button>
          <Button disabled={false} autoFocus onClick={reset}>
            Keep editing
          </Button>
        </div>
      </div>
    </dialog>
  );
}
