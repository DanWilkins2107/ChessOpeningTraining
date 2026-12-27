import { CloseIcon } from '../../../../../../../../../../shared/CloseIcon/CloseIcon';
import { IconButton } from '../../../../../../../../../../shared/IconButton/IconButton';
import type { MovesCap } from '../../shared/MovesCap/MovesCap';
import { capErrorWording } from './elements/capErrorWording/capErrorWording';
import './CapErrorNotice.css';

type CapErrorNoticeProps = {
  error: { id: number; cap: MovesCap } | undefined;
  onDismiss: () => void;
};

export function CapErrorNotice({ error, onDismiss }: CapErrorNoticeProps) {
  if (!error) return null;
  const { title, advice } = capErrorWording[error.cap];

  return (
    // Added again for each error, so screen readers announce repeats.
    <div key={error.id} role="alert" className="cap-error-notice">
      <div className="cap-error-notice-text">
        <p className="cap-error-notice-title">{title}</p>
        <p>We haven't added your last change. {advice}</p>
      </div>
      <IconButton label="Dismiss" onClick={onDismiss}>
        <CloseIcon />
      </IconButton>
    </div>
  );
}
