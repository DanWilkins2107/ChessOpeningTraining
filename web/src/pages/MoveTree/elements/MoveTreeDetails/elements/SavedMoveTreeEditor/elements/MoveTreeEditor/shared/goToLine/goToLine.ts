import type { EditorState } from '../EditorState/EditorState';

const startsWith = (path: string[], line: string[]) =>
  line.length <= path.length && line.every((san, i) => san === path[i]);

export const goToLine = (state: EditorState, line: string[]): EditorState => ({
  ...state,
  path: startsWith(state.path, line) ? state.path : line,
  ply: line.length,
});
