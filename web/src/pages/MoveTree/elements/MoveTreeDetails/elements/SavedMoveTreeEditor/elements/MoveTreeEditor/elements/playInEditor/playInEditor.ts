import type { PartialMove } from 'chess.ts';
import { currentLine } from '../../shared/currentLine/currentLine';
import type { EditorState } from '../../shared/EditorState/EditorState';
import { goToLine } from '../../shared/goToLine/goToLine';
import { playMove } from './elements/playMove/playMove';

export function playInEditor(
  state: EditorState,
  move: string | PartialMove,
  startFen?: string | null,
): EditorState {
  const played = playMove(state.tree, currentLine(state), move, startFen);
  if (played === null) return state;
  return goToLine({ ...state, tree: played.tree }, played.line);
}
