import { useRef, useState } from 'react';
import type { SavedMoves } from '../../../../shared/SavedMoves/SavedMoves';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { pathInTree } from './elements/pathInTree/pathInTree';
import { useAutosave } from './elements/useAutosave/useAutosave';

type CapError = { message: string | undefined; dismiss: () => void };

export function useEditorState(
  saved: SavedMoves,
  save: (edited: SavedMoves) => Promise<number>,
): [EditorState, SetEditorState, CapError] {
  const [state, setShownState] = useState<EditorState>({
    tree: saved.moves,
    path: [],
    ply: 0,
  });
  // Up to date even between renders, so no edit is worked out from old moves.
  const latest = useRef(state);
  const lastSaved = useRef(saved.moves);
  const [capMessage, setCapMessage] = useState<string>();

  const autosave = useAutosave(saved.version, save, {
    onSaved: (moves) => {
      lastSaved.current = moves;
      setCapMessage(undefined);
    },
    onCapError: (message) => {
      const tree = lastSaved.current;
      const path = pathInTree(tree, latest.current.path);
      const ply = Math.min(latest.current.ply, path.length);
      latest.current = { tree, path, ply };
      setShownState(latest.current);
      setCapMessage(message);
    },
  });

  const setState: SetEditorState = (update) => {
    const next = update(latest.current);
    if (next.tree !== latest.current.tree) autosave(next.tree);
    latest.current = next;
    setShownState(next);
  };

  const capError = {
    message: capMessage,
    dismiss: () => setCapMessage(undefined),
  };
  return [state, setState, capError];
}
