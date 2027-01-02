import type { EditorState } from '../EditorState/EditorState';
import { startsWith } from './elements/startsWith/startsWith';

export const goToLine = (state: EditorState, line: string[]): EditorState => ({
  ...state,
  path: startsWith(state.path, line) ? state.path : line,
  ply: line.length,
});
