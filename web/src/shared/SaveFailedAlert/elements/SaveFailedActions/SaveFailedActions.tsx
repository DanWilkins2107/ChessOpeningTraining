import { Button } from '../../../Button/Button';

type SaveFailedActionsProps = {
  busy: boolean;
  onRetry: () => void;
  onRevert?: () => void;
};

export function SaveFailedActions({
  busy,
  onRetry,
  onRevert,
}: SaveFailedActionsProps) {
  return (
    <>
      <Button
        disabled={false}
        aria-disabled={busy}
        onClick={() => {
          if (!busy) onRetry();
        }}
      >
        {busy ? 'Trying…' : 'Try again'}
      </Button>
      {onRevert && (
        <Button disabled={busy} variant="secondary" onClick={onRevert}>
          Revert to last saved
        </Button>
      )}
    </>
  );
}
