import { CloseIcon } from '../../../../../../../../../../shared/CloseIcon/CloseIcon';
import { IconButton } from '../../../../../../../../../../shared/IconButton/IconButton';
import { capErrorWording } from './elements/capErrorWording/capErrorWording';
import './CapErrorNotice.css';

type CapErrorNoticeProps = {
  error: { id: number; message: string } | undefined;
  onDismiss: () => void;
};

export function CapErrorNotice({ error, onDismiss }: CapErrorNoticeProps) {
  if (!error) return null;
  const { title, advice } = capErrorWording(error.message);

  return (
    // Added again for each error, so screen readers announce repeats.
    <div key={error.id} role="alert" className="cap-error-notice">
      <div className="cap-error-notice-text">
        <p className="cap-error-notice-title">{title}</p>
        <p>We've undone your latest changes. {advice}</p>
      </div>
      <IconButton label="Dismiss" onClick={onDismiss}>
        <CloseIcon />
      </IconButton>
    </div>
  );
}
