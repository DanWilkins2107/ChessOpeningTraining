import type { EditorState } from '../EditorState/EditorState';
import type { MovesCap } from '../MovesCap/MovesCap';

// Only takes a function of the current state, so quick key presses can't act on
// an old one. An edit that would break a cap isn't made, and returns the cap.
export type SetEditorState = (
  update: (current: EditorState) => EditorState,
) => MovesCap | void;
