import { CloseIcon } from '../../../../../../../../../../shared/CloseIcon/CloseIcon';
import { IconButton } from '../../../../../../../../../../shared/IconButton/IconButton';
import { capErrorWording } from './elements/capErrorWording/capErrorWording';
import './CapErrorNotice.css';

type CapErrorNoticeProps = { message: string; onDismiss: () => void };

export function CapErrorNotice({ message, onDismiss }: CapErrorNoticeProps) {
  const { title, advice } = capErrorWording(message);

  return (
    <div role="alert" className="cap-error-notice">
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
