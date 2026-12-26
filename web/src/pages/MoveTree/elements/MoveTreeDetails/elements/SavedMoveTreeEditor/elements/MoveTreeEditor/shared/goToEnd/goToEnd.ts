import type { EditorState } from '../EditorState/EditorState';
import { movesAfter } from '../movesAfter/movesAfter';

export function goToEnd(state: EditorState): EditorState {
  const path = [...state.path];
  let [next] = movesAfter(state.tree, path);
  while (next) {
    path.push(next.san);
    [next] = next.children;
  }
  return { ...state, path, ply: path.length };
}
