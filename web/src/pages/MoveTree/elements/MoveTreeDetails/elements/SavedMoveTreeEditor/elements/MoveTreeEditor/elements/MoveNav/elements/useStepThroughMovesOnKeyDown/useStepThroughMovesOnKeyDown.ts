import { useEffect } from 'react';
import type { EditorState } from '../../../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../../../shared/SetEditorState/SetEditorState';

const hasModifier = (event: KeyboardEvent) =>
  event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;

const isTextField = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.closest('[contenteditable]:not([contenteditable="false"])') !==
    null ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

export function useStepThroughMovesOnKeyDown(
  stepsByKey: Map<string, (state: EditorState) => EditorState>,
  setState: SetEditorState,
) {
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
      const step = stepsByKey.get(event.key);
      if (!step) return;
      event.preventDefault();
      setState(step);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });
}
