import { useMemo, useReducer } from 'react';
import type { PartialMove } from 'chess.ts';
import { linePosition } from '../../../../../../../../../../shared/linePosition/linePosition';
import { editorReducer } from '../../shared/editorReducer/editorReducer';

export function useMoveEditor(startFen?: string) {
  const [state, dispatch] = useReducer(editorReducer, {
    tree: [],
    path: [],
    ply: 0,
  });
  const line = useMemo(
    () => state.path.slice(0, state.ply),
    [state.path, state.ply],
  );
  const position = useMemo(
    () => linePosition(line, startFen),
    [line, startFen],
  );
  const play = (move: string | PartialMove) =>
    dispatch({ type: 'play', move, startFen });

  return { state, dispatch, line, position, play };
}
