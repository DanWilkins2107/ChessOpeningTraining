import { useEffect } from 'react';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { goToEnd } from '../../shared/goToEnd/goToEnd';
import { BackIcon } from './elements/BackIcon/BackIcon';
import { ForwardIcon } from './elements/ForwardIcon/ForwardIcon';
import { ToEndIcon } from './elements/ToEndIcon/ToEndIcon';
import { ToStartIcon } from './elements/ToStartIcon/ToStartIcon';
import { stepForward } from './elements/stepForward/stepForward';
import './MoveNav.css';

type MoveNavProps = { state: EditorState; setState: SetEditorState };

const hasModifier = (event: KeyboardEvent) =>
  event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;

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
    {
      label: 'To start',
      key: 'Home',
      Icon: ToStartIcon,
      go: goToStart,
      on: canBack,
    },
    {
      label: 'Back',
      key: 'ArrowLeft',
      Icon: BackIcon,
      go: stepBack,
      on: canBack,
    },
    {
      label: 'Forward',
      key: 'ArrowRight',
      Icon: ForwardIcon,
      go: stepForward,
      on: canForward,
    },
    {
      label: 'To end',
      key: 'End',
      Icon: ToEndIcon,
      go: goToEnd,
      on: canForward,
    },
  ];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // The keys work whichever tab is open, unless something on the page, such
      // as the tab list, has already used the key. In a text field they move the
      // caret.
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
      {controls.map(({ label, Icon, go, on }) => (
        <button
          key={label}
          type="button"
          className="move-nav-button"
          aria-label={label}
          onClick={() => setState(go)}
          disabled={!on}
        >
          <Icon className="move-nav-icon" />
        </button>
      ))}
    </div>
  );
}
