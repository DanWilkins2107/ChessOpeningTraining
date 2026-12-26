import { useRef, useState } from 'react';
import type { SavedMoves } from '../../../../shared/SavedMoves/SavedMoves';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { useAutosave } from './elements/useAutosave/useAutosave';

export type Unsaved = {
  isUnsaved: () => boolean;
  flush: () => Promise<boolean>;
};

export function useEditorState(
  saved: SavedMoves,
  save: (edited: SavedMoves) => Promise<number>,
): [EditorState, SetEditorState, Unsaved] {
  const [state, setShownState] = useState<EditorState>({
    tree: saved.moves,
    path: [],
    ply: 0,
  });
  const { autosave, isUnsaved, flush } = useAutosave(saved.version, save);
  // Up to date even between renders, so no edit is worked out from old moves.
  const latest = useRef(state);

  const setState: SetEditorState = (update) => {
    const next = update(latest.current);
    if (next.tree !== latest.current.tree) autosave(next.tree);
    latest.current = next;
    setShownState(next);
  };

  return [state, setState, { isUnsaved, flush }];
}
