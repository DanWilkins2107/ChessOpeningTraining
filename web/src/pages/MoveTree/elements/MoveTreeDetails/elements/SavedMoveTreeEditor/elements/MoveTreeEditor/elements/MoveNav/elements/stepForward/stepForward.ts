import type { EditorState } from '../../../../shared/EditorState/EditorState';
import { movesAfter } from '../../shared/movesAfter/movesAfter';

// Returns the same state when there is nothing to come, so callers can tell.
export function stepForward(state: EditorState): EditorState {
  const { tree, path, ply } = state;
  if (ply < path.length) return { ...state, ply: ply + 1 };
  const [next] = movesAfter(tree, path);
  return next ? { ...state, path: [...path, next.san], ply: ply + 1 } : state;
}
