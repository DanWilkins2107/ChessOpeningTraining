import { SaveLockCard as Card } from '../../../../../../../../../../shared/SaveLockCard/SaveLockCard';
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
      <Card
        latest="changes"
        busy={busy}
        onRetry={onRetry}
        onRevert={onRevert}
      />
    );
  return (
    <Card
      conflictIcon={DevicesIcon}
      heading="Edited somewhere else"
      message="This move tree was changed in another tab or device. Keeping your version replaces those changes."
    >
      <ConflictActions
        busy={busy}
        onOverwrite={onOverwrite}
        stopCountingAsUnsaved={stopCountingAsUnsaved}
      />
    </Card>
  );
}
