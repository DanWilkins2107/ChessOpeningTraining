import { useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';
import type { SaveLock } from '../../shared/SaveLock/SaveLock';
import { CloudIcon } from './elements/CloudIcon/CloudIcon';
import { ConflictActions } from './elements/ConflictActions/ConflictActions';
import { DevicesIcon } from './elements/DevicesIcon/DevicesIcon';
import { SaveFailedActions } from './elements/SaveFailedActions/SaveFailedActions';
import './SaveLockCard.css';

type SaveLockCardProps = {
  lock: SaveLock;
  // Takes the focus when the card goes, if a button in the card had it.
  focusAfter: RefObject<HTMLElement | null>;
  onRetry: () => void;
  onRevert: () => void;
  onOverwrite: () => void;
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
  focusAfter,
  onRetry,
  onRevert,
  onOverwrite,
}: SaveLockCardProps) {
  const card = useRef<HTMLDivElement>(null);

  // A layout effect's cleanup runs while the focused button is still there.
  useLayoutEffect(() => {
    const shownCard = card.current!;
    const next = focusAfter.current;
    return () => {
      if (shownCard.contains(document.activeElement)) next?.focus();
    };
  }, [focusAfter]);

  const { reason, busy } = lock;
  const { Icon, heading, message } = CONTENT[reason];

  return (
    <div ref={card} className="save-lock">
      <div className="save-lock-card" role="alert">
        <span className="save-lock-badge">
          <Icon className="save-lock-icon" />
        </span>
        <h2 className="save-lock-heading">{heading}</h2>
        <p className="save-lock-message">{message}</p>
        <div className="save-lock-actions">
          {reason === 'conflict' ? (
            <ConflictActions busy={busy} onOverwrite={onOverwrite} />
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
