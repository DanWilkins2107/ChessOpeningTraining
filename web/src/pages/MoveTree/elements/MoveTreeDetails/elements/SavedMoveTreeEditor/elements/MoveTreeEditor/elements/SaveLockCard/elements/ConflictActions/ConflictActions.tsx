import { Button } from '../../../../../../../../../../../../shared/Button/Button';

type ConflictActionsProps = {
  busy: boolean;
  onOverwrite: () => void;
  stopCountingAsUnsaved: () => void;
};

export function ConflictActions({
  busy,
  onOverwrite,
  stopCountingAsUnsaved,
}: ConflictActionsProps) {
  return (
    <>
      <Button
        disabled={busy}
        onClick={() => {
          // Or the browser would ask about leaving with unsaved edits.
          stopCountingAsUnsaved();
          window.location.reload();
        }}
      >
        Load the other version
      </Button>
      <Button
        disabled={false}
        aria-disabled={busy}
        variant="secondary"
        onClick={() => {
          if (!busy) onOverwrite();
        }}
      >
        {busy ? 'Saving…' : 'Keep my version'}
      </Button>
    </>
  );
}
