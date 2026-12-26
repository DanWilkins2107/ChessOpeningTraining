import { useRef, useState } from 'react';
import type { SavedMoves } from '../../../../shared/SavedMoves/SavedMoves';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { useAutosave, type SaveLock } from './elements/useAutosave/useAutosave';

type SaveLockControls = {
  lock?: SaveLock;
  retry: () => void;
  revert: () => void;
  overwrite: () => void;
};

export function useEditorState(
  id: string,
  saved: SavedMoves,
  save: (edited: SavedMoves) => Promise<number>,
): [EditorState, SetEditorState, SaveLockControls] {
  const [state, setShownState] = useState<EditorState>({
    tree: saved.moves,
    path: [],
    ply: 0,
  });
  const { autosave, lock, retry, revert, overwrite } = useAutosave(
    id,
    saved,
    save,
  );
  // Up to date even between renders, so no edit is worked out from old moves.
  const latest = useRef(state);

  const setState: SetEditorState = (update) => {
    const next = update(latest.current);
    if (next.tree !== latest.current.tree) {
      if (lock) return;
      autosave(next.tree);
    }
    latest.current = next;
    setShownState(next);
  };

  const controls: SaveLockControls = {
    lock,
    retry: () => retry(latest.current.tree),
    overwrite: () => void overwrite(latest.current.tree),
    revert: () => {
      const reverted = { tree: revert(), path: [], ply: 0 };
      latest.current = reverted;
      setShownState(reverted);
    },
  };

  return [state, setState, controls];
}
