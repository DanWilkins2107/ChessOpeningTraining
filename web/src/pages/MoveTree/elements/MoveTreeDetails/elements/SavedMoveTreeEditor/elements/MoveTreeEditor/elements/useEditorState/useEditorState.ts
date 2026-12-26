import { useMemo, useRef, useState } from 'react';
import { linePosition } from '../../../../../../../../../../shared/linePosition/linePosition';
import type { SavedMoves } from '../../../../shared/SavedMoves/SavedMoves';
import { currentLine } from '../../shared/currentLine/currentLine';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { useAutosave } from './elements/useAutosave/useAutosave';

const atStart = (tree: EditorState['tree']): EditorState => ({
  tree,
  path: [],
  ply: 0,
});

export function useEditorState(
  saved: SavedMoves,
  save: (edited: SavedMoves) => Promise<number>,
  fetchVersion: () => Promise<number>,
) {
  const [state, setShownState] = useState(() => atStart(saved.moves));
  const { path, ply } = state;
  const line = useMemo(() => currentLine({ path, ply }), [path, ply]);
  const position = useMemo(() => linePosition(line), [line]);
  const { lock, autosave, retry, overwrite, revert } = useAutosave(
    saved,
    save,
    fetchVersion,
  );
  // Up to date even between renders, so no edit is worked out from old moves.
  const latest = useRef(state);

  const show = (next: EditorState) => {
    latest.current = next;
    setShownState(next);
  };

  const setState: SetEditorState = (update) => {
    const next = update(latest.current);
    if (next.tree !== latest.current.tree) {
      if (lock) return;
      autosave(next.tree);
    }
    show(next);
  };

  return {
    state,
    setState,
    line,
    position,
    lock,
    retrySave: () => retry(latest.current.tree),
    overwriteSaved: () => overwrite(latest.current.tree),
    revertToSaved: () => show(atStart(revert())),
  };
}
