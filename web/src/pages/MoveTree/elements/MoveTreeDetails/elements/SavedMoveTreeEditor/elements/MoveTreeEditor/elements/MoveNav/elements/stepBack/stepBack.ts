import type { EditorState } from '../../../../shared/EditorState/EditorState';

export const stepBack = (state: EditorState): EditorState => ({
  ...state,
  ply: Math.max(0, state.ply - 1),
});
