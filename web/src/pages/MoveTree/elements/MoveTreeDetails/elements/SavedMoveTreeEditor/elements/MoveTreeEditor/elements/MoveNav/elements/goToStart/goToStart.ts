import type { EditorState } from '../../../../shared/EditorState/EditorState';

export const goToStart = (state: EditorState): EditorState => ({
  ...state,
  ply: 0,
});
