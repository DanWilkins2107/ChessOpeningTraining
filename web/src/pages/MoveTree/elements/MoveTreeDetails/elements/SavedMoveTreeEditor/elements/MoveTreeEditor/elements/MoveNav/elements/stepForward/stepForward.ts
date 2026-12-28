import type { EditorState } from '../../../../shared/EditorState/EditorState';
import { movesAfter } from '../../../../../../../../../../../../shared/movesAfter/movesAfter';

export function stepForward(state: EditorState): EditorState {
  const { tree, path, ply } = state;
  if (ply < path.length) return { ...state, ply: ply + 1 };
  const [next] = movesAfter(tree, path);
  // The same state when there is nothing to come, so callers can tell.
  return next ? { ...state, path: [...path, next.san], ply: ply + 1 } : state;
}
