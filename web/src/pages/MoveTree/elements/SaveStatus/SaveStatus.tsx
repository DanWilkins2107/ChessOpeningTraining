import './SaveStatus.css';

export type SaveState = 'idle' | 'saving' | 'saved' | 'error';

const TEXT: Record<Exclude<SaveState, 'idle'>, string> = {
  saving: 'Saving…',
  saved: 'Saved',
  error: "Couldn't save, retrying on your next move",
};

export function SaveStatus({ state }: { state: SaveState }) {
  return (
    <div className="save-status" role="status" aria-live="polite">
      {state !== 'idle' && (
        <span className={`save-status-label save-status-${state}`}>
          <span className="save-status-icon" aria-hidden="true">
            {state === 'saved' ? '✓' : state === 'error' ? '!' : ''}
          </span>
          {TEXT[state]}
        </span>
      )}
    </div>
  );
}
