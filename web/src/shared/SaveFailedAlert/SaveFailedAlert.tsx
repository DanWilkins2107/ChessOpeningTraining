import { SaveAlert } from '../SaveAlert/SaveAlert';
import { CloudIcon } from './elements/CloudIcon/CloudIcon';
import { SaveFailedActions } from './elements/SaveFailedActions/SaveFailedActions';

type SaveFailedAlertProps = {
  latest: 'changes' | 'answers';
  busy: boolean;
  onRetry: () => void;
  onRevert?: () => void;
};

export function SaveFailedAlert({
  latest,
  busy,
  onRetry,
  onRevert,
}: SaveFailedAlertProps) {
  return (
    <SaveAlert
      Icon={CloudIcon}
      heading="Can't save right now"
      message={`You may be offline. Your latest ${latest} are still here, so keep this page open and try again.`}
    >
      <SaveFailedActions busy={busy} onRetry={onRetry} onRevert={onRevert} />
    </SaveAlert>
  );
}
