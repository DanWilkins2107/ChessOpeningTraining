import { SaveStatus } from '../../shared/SaveStatus/SaveStatus';
import './SettingNote.css';

type SettingNoteProps = {
  outcome: typeof SaveStatus.Saved | typeof SaveStatus.Failed;
};

export function SettingNote({ outcome }: SettingNoteProps) {
  if (outcome === SaveStatus.Failed) {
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
