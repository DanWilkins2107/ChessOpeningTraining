import './SettingNote.css';

type SettingNoteProps = { outcome: 'saved' | 'failed' };

export function SettingNote({ outcome }: SettingNoteProps) {
  if (outcome === 'failed') {
    return (
      <span role="alert" className="setting-note setting-note-failed">
        Not saved
      </span>
    );
  }

  return (
    <span role="status" className="setting-note setting-note-saved">
      <span aria-hidden="true">✓ </span>Saved
    </span>
  );
}
