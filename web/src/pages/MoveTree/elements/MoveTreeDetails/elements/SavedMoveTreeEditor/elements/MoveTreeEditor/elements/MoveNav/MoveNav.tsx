import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { goToEnd } from '../../shared/goToEnd/goToEnd';
import { MoveNavButtons } from '../../../../../../../../shared/MoveNavButtons/MoveNavButtons';
import { stepForward } from './elements/stepForward/stepForward';
import { useStepThroughMovesOnKeyDown } from './elements/useStepThroughMovesOnKeyDown/useStepThroughMovesOnKeyDown';

type MoveNavProps = { state: EditorState; setState: SetEditorState };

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

  useStepThroughMovesOnKeyDown(KEY_STEPS, setState);

  return (
    <MoveNavButtons
      onToStart={canBack ? () => setState(goToStart) : undefined}
      onBack={canBack ? () => setState(stepBack) : undefined}
      onForward={canForward ? () => setState(stepForward) : undefined}
      onToEnd={canForward ? () => setState(goToEnd) : undefined}
    />
  );
}
