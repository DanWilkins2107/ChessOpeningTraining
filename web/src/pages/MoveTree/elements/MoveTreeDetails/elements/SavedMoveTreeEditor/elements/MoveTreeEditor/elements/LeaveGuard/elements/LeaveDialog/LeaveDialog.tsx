import { useRef } from 'react';
import { Button } from '../../../../../../../../../../../../shared/Button/Button';
import { Modal } from '../../../../../../../../../../../../shared/Modal/Modal';
import type { SaveResult } from '../../../../shared/SaveResult/SaveResult';
import { useFocusOnOpen } from './elements/useFocusOnOpen/useFocusOnOpen';
import { useSaveThenLeave } from './elements/useSaveThenLeave/useSaveThenLeave';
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
      "This move tree was changed in another tab or device. If you leave now, you'll lose your latest changes.",
  },
};

type LeaveDialogProps = {
  saveNow: () => Promise<SaveResult>;
  onLeave: () => void;
  onStay: () => void;
};

export function LeaveDialog({ saveNow, onLeave, onStay }: LeaveDialogProps) {
  const { status, retry } = useSaveThenLeave(saveNow, onLeave);
  const dialog = useRef<HTMLDialogElement>(null);
  const keepEditingButton = useFocusOnOpen();

  const { title, detail } = TEXT[status];
  const canRetry = status === 'failed';

  return (
    <Modal
      ref={dialog}
      titleId="leave-dialog-title"
      detailId="leave-dialog-detail"
      locked={false}
      onClose={onStay}
    >
      <div aria-live="polite">
        <h2 id="leave-dialog-title" className="leave-dialog-title">
          {title}
        </h2>
        <p id="leave-dialog-detail" className="leave-dialog-detail">
          {detail}
        </p>
      </div>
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
          ref={keepEditingButton}
          variant={canRetry ? 'secondary' : 'primary'}
          disabled={false}
          autoFocus={!canRetry}
          // Closed rather than just unmounted, so focus returns to the link.
          onClick={() => dialog.current?.close()}
        >
          Keep editing
        </Button>
      </div>
    </Modal>
  );
}
