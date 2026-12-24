import type { EditorState } from '../EditorState/EditorState';

// Only takes a function of the current state, so quick key presses can't act on
// an old one.
export type SetEditorState = (
  update: (current: EditorState) => EditorState,
) => void;
