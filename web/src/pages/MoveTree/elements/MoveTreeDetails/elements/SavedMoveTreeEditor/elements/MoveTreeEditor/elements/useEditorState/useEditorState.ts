import { useRef, useState } from 'react';
import type { SavedMoves } from '../../../../shared/SavedMoves/SavedMoves';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { MovesCap } from '../../shared/MovesCap/MovesCap';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { brokenCap } from './elements/brokenCap/brokenCap';
import { useAutosave } from './elements/useAutosave/useAutosave';

type CapError = {
  // A new id for each error, so a repeat of the same cap can be told apart.
  shownCapError: { id: number; cap: MovesCap } | undefined;
  dismiss: () => void;
};

export function useEditorState(
  saved: SavedMoves,
  save: (edited: SavedMoves) => Promise<number>,
): [EditorState, SetEditorState, CapError] {
  const [state, setShownState] = useState<EditorState>({
    tree: saved.moves,
    path: [],
    ply: 0,
  });
  const autosave = useAutosave(saved.version, save);
  // Up to date even between renders, so no edit is worked out from old moves.
  const latest = useRef(state);
  const [shownCapError, setShownCapError] =
    useState<CapError['shownCapError']>();

  const setState: SetEditorState = (update) => {
    const next = update(latest.current);
    if (next.tree !== latest.current.tree) {
      const cap = brokenCap(next.tree);
      if (cap) {
        setShownCapError((previous) => ({ id: (previous?.id ?? 0) + 1, cap }));
        return cap;
      }
      setShownCapError(undefined);
      autosave(next.tree);
    }
    latest.current = next;
    setShownState(next);
  };

  const capError = {
    shownCapError,
    dismiss: () => setShownCapError(undefined),
  };
  return [state, setState, capError];
}
