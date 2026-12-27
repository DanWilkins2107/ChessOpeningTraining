import { Button } from '../../../../../../../../../../../../shared/Button/Button';

type ConflictActionsProps = { busy: boolean; onOverwrite: () => void };

export function ConflictActions({ busy, onOverwrite }: ConflictActionsProps) {
  return (
    <>
      <Button disabled={busy} onClick={() => window.location.reload()}>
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
