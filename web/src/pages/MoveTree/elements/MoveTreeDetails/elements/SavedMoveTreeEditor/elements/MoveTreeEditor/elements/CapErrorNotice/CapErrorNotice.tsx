import './CapErrorNotice.css';

type CapErrorNoticeProps = { message: string; onClose: () => void };

export function CapErrorNotice({ message, onClose }: CapErrorNoticeProps) {
  return (
    <div role="alert" className="cap-error-notice">
      <div className="cap-error-notice-text">
        <p className="cap-error-notice-title">{message}</p>
        <p>We've undone your unsaved changes. You can keep editing.</p>
      </div>
      <button
        type="button"
        className="cap-error-notice-close"
        aria-label="Dismiss"
        onClick={onClose}
      >
        ×
      </button>
    </div>
  );
}
