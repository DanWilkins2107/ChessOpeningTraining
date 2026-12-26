import { currentLine } from '../../../../shared/currentLine/currentLine';
import type { EditorState } from '../../../../shared/EditorState/EditorState';
import { deleteMoveFromMoves } from './elements/deleteMoveFromMoves/deleteMoveFromMoves';

export function deleteCurrentMove(state: EditorState): EditorState {
  if (state.ply === 0) return state;
  const line = currentLine(state);
  const parent = line.slice(0, -1);
  return {
    tree: deleteMoveFromMoves(state.tree, line),
    path: parent,
    ply: parent.length,
  };
}
