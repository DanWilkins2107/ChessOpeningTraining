import './RevealButton.css';

type RevealButtonProps = { revealed: boolean; onToggle: () => void };

export function RevealButton({ revealed, onToggle }: RevealButtonProps) {
  const action = revealed ? 'Hide' : 'Show';

  return (
    <button
      type="button"
      className="text-input-reveal"
      aria-label={`${action} password`}
      onClick={onToggle}
    >
      {action}
    </button>
  );
}
