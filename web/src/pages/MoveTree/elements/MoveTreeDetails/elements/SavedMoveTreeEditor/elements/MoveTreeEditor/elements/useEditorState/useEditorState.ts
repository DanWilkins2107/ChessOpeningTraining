import { useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { z } from '../../../../../../../../../../z';
import type { SavedMoves } from '../../../../shared/SavedMoves/SavedMoves';
import type { EditNow } from '../../shared/EditNow/EditNow';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { MovesCap } from '../../shared/MovesCap/MovesCap';
import type { NewTreeState } from '../../shared/NewTreeState/NewTreeState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { goToEnd } from '../../shared/goToEnd/goToEnd';
import { brokenCap } from './elements/brokenCap/brokenCap';
import { useAutosave } from './elements/useAutosave/useAutosave';
import { useCurrentPosition } from './elements/useCurrentPosition/useCurrentPosition';

const atStart = (tree: EditorState['tree']): EditorState => ({
  tree,
  path: [],
  ply: 0,
});

const newTreeStateSchema: z.ZodType<NewTreeState> = z.object({
  openAtLastMove: z.literal(true),
});

type ShownCapError = {
  // A new id for each error, so a repeat of the same cap can be told apart.
  id: number;
  cap: MovesCap;
};

export function useEditorState(
  saved: SavedMoves,
  save: (edited: SavedMoves) => Promise<number>,
  fetchVersion: () => Promise<number>,
  startFen?: string | null,
) {
  const openAtLastMove = newTreeStateSchema.safeParse(
    useLocation().state,
  ).success;
  const [state, setShownState] = useState(() => {
    const start = atStart(saved.moves);
    return openAtLastMove ? goToEnd(start) : start;
  });
  const { line, position } = useCurrentPosition(state, startFen);
  const {
    lock,
    autosave,
    retry,
    overwrite,
    revert,
    stopCountingAsUnsaved,
    isUnsaved,
    saveNow,
  } = useAutosave(saved, save, fetchVersion);
  // Up to date even between renders, so no edit is worked out from old moves.
  const latest = useRef(state);
  const [shownCapError, setShownCapError] = useState<ShownCapError>();

  const dismissCapError = () => setShownCapError(undefined);

  const show = (next: EditorState) => {
    latest.current = next;
    setShownState(next);
  };

  const setState: SetEditorState = (update) => {
    const next = update(latest.current);
    if (next.tree !== latest.current.tree) {
      if (lock) return;
      const cap = brokenCap(next.tree);
      if (cap) {
        setShownCapError((previous) => ({ id: (previous?.id ?? 0) + 1, cap }));
        return cap;
      }
      dismissCapError();
      autosave(next.tree);
    }
    show(next);
  };

  // Saves without waiting out the delay. Goes ahead even while locked, as
  // retrying or overwriting sends the latest moves.
  const editNow: EditNow = (update) => {
    const next = update(latest.current);
    dismissCapError();
    show(next);
    autosave(next.tree);
    return saveNow();
  };

  return {
    state,
    setState,
    editNow,
    line,
    position,
    capError: { shownCapError, dismiss: dismissCapError },
    lock,
    retrySave: () => retry(latest.current.tree),
    overwriteSaved: () => overwrite(latest.current.tree),
    revertToSaved: () => {
      dismissCapError();
      show(atStart(revert()));
    },
    stopCountingAsUnsaved,
    isUnsaved,
    saveNow,
  };
}
