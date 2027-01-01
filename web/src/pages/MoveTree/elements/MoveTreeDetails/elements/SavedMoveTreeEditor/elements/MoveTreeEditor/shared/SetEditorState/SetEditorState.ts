import type { EditorState } from '../EditorState/EditorState';
import type { MovesCap } from '../MovesCap/MovesCap';

export type SetEditorState = (
  update: (current: EditorState) => EditorState,
) => MovesCap | void;
