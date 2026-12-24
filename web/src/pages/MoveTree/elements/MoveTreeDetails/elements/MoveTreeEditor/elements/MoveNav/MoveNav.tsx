import { useEffect } from 'react';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { goToEnd } from './elements/goToEnd/goToEnd';
import { stepForward } from './elements/stepForward/stepForward';
import './MoveNav.css';

type MoveNavProps = { state: EditorState; setState: SetEditorState };

const hasModifier = (event: KeyboardEvent) =>
  event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;

// The keys move the caret in a text field, so they're left to it there.
const isTextField = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.closest('[contenteditable]:not([contenteditable="false"])') !==
    null ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

const goToStart = (state: EditorState): EditorState => ({ ...state, ply: 0 });

const stepBack = (state: EditorState): EditorState => ({
  ...state,
  ply: Math.max(0, state.ply - 1),
});

export function MoveNav({ state, setState }: MoveNavProps) {
  const canBack = state.ply > 0;
  const canForward = stepForward(state) !== state;
  const controls = [
    { label: 'To start', key: 'Home', icon: '⏮', go: goToStart, on: canBack },
    { label: 'Back', key: 'ArrowLeft', icon: '◀', go: stepBack, on: canBack },
    {
      label: 'Forward',
      key: 'ArrowRight',
      icon: '▶',
      go: stepForward,
      on: canForward,
    },
    { label: 'To end', key: 'End', icon: '⏭', go: goToEnd, on: canForward },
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
      setState(control.go);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="move-nav" role="group" aria-label="Move navigation">
      {controls.map(({ label, icon, go, on }) => (
        <button
          key={label}
          type="button"
          className="move-nav-button"
          aria-label={label}
          onClick={() => setState(go)}
          disabled={!on}
        >
          {icon}
        </button>
      ))}
    </div>
  );
}
