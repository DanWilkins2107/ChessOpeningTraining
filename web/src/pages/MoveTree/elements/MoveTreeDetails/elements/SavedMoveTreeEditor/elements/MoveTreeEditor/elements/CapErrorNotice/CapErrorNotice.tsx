import './CapErrorNotice.css';

type CapErrorNoticeProps = { message: string; onClose: () => void };

// PROTOTYPE: the database's messages, in the words the app uses.
const NEW_TREE = 'Create a new move tree to add more.';
const wording = (message: string) => {
  if (message.includes('1000 lines'))
    return ['A move tree can have at most 1000 lines', NEW_TREE];
  if (message.includes('600 plies'))
    return ['A line can be at most 300 moves long'];
  if (message.includes('512 KB')) return ['This move tree is full', NEW_TREE];
  return [message];
};

export function CapErrorNotice({ message, onClose }: CapErrorNoticeProps) {
  const [title, advice] = wording(message);
  return (
    <div role="alert" className="cap-error-notice">
      <div className="cap-error-notice-text">
        <p className="cap-error-notice-title">{title}</p>
        <p>We've undone your latest changes. {advice}</p>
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
