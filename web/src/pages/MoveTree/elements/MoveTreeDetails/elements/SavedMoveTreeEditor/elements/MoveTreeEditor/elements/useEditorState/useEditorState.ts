import { useRef, useState } from 'react';
import type { MoveNode } from '../../../../../../../../../../shared/MoveNode/MoveNode';
import type { SavedMoves } from '../../../../shared/SavedMoves/SavedMoves';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { useAutosave } from './elements/useAutosave/useAutosave';

// The part of the path still in the tree, so the board stays as close as it can.
const pathIn = (tree: MoveNode[], path: string[]): string[] => {
  const node = tree.find(({ san }) => san === path[0]);
  return node ? [node.san, ...pathIn(node.children, path.slice(1))] : [];
};

export function useEditorState(
  saved: SavedMoves,
  save: (edited: SavedMoves) => Promise<number>,
): [EditorState, SetEditorState, string | undefined, () => void] {
  const [state, setShownState] = useState<EditorState>({
    tree: saved.moves,
    path: [],
    ply: 0,
  });
  // Up to date even between renders, so no edit is worked out from old moves.
  const latest = useRef(state);
  const lastSaved = useRef(saved.moves);
  const [capError, setCapError] = useState<string>();

  const autosave = useAutosave(
    saved.version,
    save,
    (moves) => {
      lastSaved.current = moves;
      setCapError(undefined);
    },
    (message) => {
      const tree = lastSaved.current;
      const path = pathIn(tree, latest.current.path);
      const ply = Math.min(latest.current.ply, path.length);
      latest.current = { tree, path, ply };
      setShownState(latest.current);
      setCapError(message);
    },
  );

  const setState: SetEditorState = (update) => {
    const next = update(latest.current);
    if (next.tree !== latest.current.tree) autosave(next.tree);
    latest.current = next;
    setShownState(next);
  };

  return [state, setState, capError, () => setCapError(undefined)];
}
