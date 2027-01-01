import { useEffect } from 'react';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { goToEnd } from '../../shared/goToEnd/goToEnd';
import { MoveNavButtons } from '../../../../../../../../shared/MoveNavButtons/MoveNavButtons';
import { stepForward } from './elements/stepForward/stepForward';
import { hasModifier } from './elements/hasModifier/hasModifier';
import { isTextField } from './elements/isTextField/isTextField';
import { goToStart } from './elements/goToStart/goToStart';
import { stepBack } from './elements/stepBack/stepBack';
import { KEY_STEPS } from './MoveNav.constants';

type MoveNavProps = { state: EditorState; setState: SetEditorState };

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
