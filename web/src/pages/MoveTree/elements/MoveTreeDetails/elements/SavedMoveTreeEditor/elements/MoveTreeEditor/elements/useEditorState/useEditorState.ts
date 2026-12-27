import { useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { z } from '../../../../../../../../../../z';
import type { SavedMoves } from '../../../../shared/SavedMoves/SavedMoves';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { NewTreeState } from '../../shared/NewTreeState/NewTreeState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { goToEnd } from '../../shared/goToEnd/goToEnd';
import { useAutosave } from './elements/useAutosave/useAutosave';

const newTreeStateSchema: z.ZodType<NewTreeState> = z.object({
  openAtLastMove: z.literal(true),
});

export function useEditorState(
  saved: SavedMoves,
  save: (edited: SavedMoves) => Promise<number>,
): [EditorState, SetEditorState] {
  const openAtLastMove = newTreeStateSchema.safeParse(
    useLocation().state,
  ).success;
  const [state, setShownState] = useState(() => {
    const atStart: EditorState = { tree: saved.moves, path: [], ply: 0 };
    return openAtLastMove ? goToEnd(atStart) : atStart;
  });
  const autosave = useAutosave(saved.version, save);
  // Up to date even between renders, so no edit is worked out from old moves.
  const latest = useRef(state);

  const setState: SetEditorState = (update) => {
    const next = update(latest.current);
    if (next.tree !== latest.current.tree) autosave(next.tree);
    latest.current = next;
    setShownState(next);
  };

  return [state, setState];
}
