import { useEffect } from 'react';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { goToEnd } from '../../shared/goToEnd/goToEnd';
import { MoveNavButtons } from '../../../../../../../../shared/MoveNavButtons/MoveNavButtons';
import { stepForward } from './elements/stepForward/stepForward';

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

const KEY_STEPS = new Map([
  ['Home', goToStart],
  ['ArrowLeft', stepBack],
  ['ArrowRight', stepForward],
  ['End', goToEnd],
]);

export function MoveNav({ state, setState }: MoveNavProps) {
  const canBack = state.ply > 0;
  const canForward = stepForward(state) !== state;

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
      const step = KEY_STEPS.get(event.key);
      if (!step) return;
      event.preventDefault();
      setState(step);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <MoveNavButtons
      onToStart={canBack ? () => setState(goToStart) : undefined}
      onBack={canBack ? () => setState(stepBack) : undefined}
      onForward={canForward ? () => setState(stepForward) : undefined}
      onToEnd={canForward ? () => setState(goToEnd) : undefined}
    />
  );
}
