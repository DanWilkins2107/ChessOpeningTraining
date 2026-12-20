import { useEffect } from 'react';
import './MoveNav.css';

type MoveNavProps = {
  canBack: boolean;
  canForward: boolean;
  onToStart: () => void;
  onBack: () => void;
  onForward: () => void;
  onToEnd: () => void;
};

const hasModifier = (event: KeyboardEvent) =>
  event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;

// The keys move the caret in a text field, so they're left to it there.
const isTextField = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.closest('[contenteditable]:not([contenteditable="false"])') !==
    null ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

export function MoveNav({
  canBack,
  canForward,
  onToStart,
  onBack,
  onForward,
  onToEnd,
}: MoveNavProps) {
  const controls = [
    { label: 'To start', key: 'Home', icon: '⏮', run: onToStart, on: canBack },
    { label: 'Back', key: 'ArrowLeft', icon: '◀', run: onBack, on: canBack },
    {
      label: 'Forward',
      key: 'ArrowRight',
      icon: '▶',
      run: onForward,
      on: canForward,
    },
    { label: 'To end', key: 'End', icon: '⏭', run: onToEnd, on: canForward },
  ];

  useEffect(() => {
    // The keys work whichever tab is open, unless something on the page, such
    // as the tab list, has already used the key.
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        hasModifier(event) ||
        isTextField(event.target)
      )
        return;
      const control = controls.find(({ key }) => key === event.key);
      if (!control) return;
      event.preventDefault();
      control.run();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="move-nav" role="group" aria-label="Move navigation">
      {controls.map(({ label, icon, run, on }) => (
        <button
          key={label}
          type="button"
          className="move-nav-button"
          aria-label={label}
          onClick={run}
          disabled={!on}
        >
          {icon}
        </button>
      ))}
    </div>
  );
}
