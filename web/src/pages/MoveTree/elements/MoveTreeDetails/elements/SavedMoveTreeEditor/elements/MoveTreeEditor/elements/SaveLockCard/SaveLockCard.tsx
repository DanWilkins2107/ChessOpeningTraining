import { SaveAlert } from '../../../../../../../../../../shared/SaveAlert/SaveAlert';
import { SaveFailedAlert } from '../../../../../../../../../../shared/SaveFailedAlert/SaveFailedAlert';
import type { SaveLock } from '../../shared/SaveLock/SaveLock';
import { ConflictActions } from './elements/ConflictActions/ConflictActions';
import { DevicesIcon } from './elements/DevicesIcon/DevicesIcon';

type SaveLockCardProps = {
  lock: SaveLock | undefined;
  onRetry: () => void;
  onRevert: () => void;
  onOverwrite: () => void;
  stopCountingAsUnsaved: () => void;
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

  if (reason === 'failed')
    return (
      <SaveFailedAlert
        unsavedWork="changes"
        busy={busy}
        onRetry={onRetry}
        onRevert={onRevert}
      />
    );
  return (
    <SaveAlert
      Icon={DevicesIcon}
      heading="Edited somewhere else"
      message="This move tree was changed in another tab or device. Keeping your version replaces those changes."
    >
      <ConflictActions
        busy={busy}
        onOverwrite={onOverwrite}
        stopCountingAsUnsaved={stopCountingAsUnsaved}
      />
    </SaveAlert>
  );
}
