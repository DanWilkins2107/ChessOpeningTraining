import type { PostgrestError } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';
import { CONFLICT } from '../../../../../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';
import type { SavedMoves } from '../../../../../../shared/SavedMoves/SavedMoves';
import { isMovesCapError } from './elements/isMovesCapError/isMovesCapError';
import { AUTOSAVE_DELAY_MS } from './useAutosave.constants';

type Save = (edited: SavedMoves) => Promise<number>;

type AutosaveEvents = {
  onSaved: (moves: MoveNode[]) => void;
  onCapError: (message: string) => void;
};

function createAutosave(
  loadedVersion: number,
  save: Save,
  { onSaved, onCapError }: AutosaveEvents,
) {
  let version = loadedVersion;
  let unconfirmed: MoveNode[] | undefined;
  let queued: MoveNode[] | undefined;
  let saving = false;
  let refused = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const saveVersion = async (moves: MoveNode[]) => {
    const isRepeat = moves === unconfirmed;
    unconfirmed = moves;
    version = await save({ moves, version }).catch((error: PostgrestError) => {
      // A code means the database turned this attempt down. A repeat's first
      // attempt may still have been stored, unless the moves break a check.
      const notStored = isRepeat ? isMovesCapError(error) : error.code;
      if (notStored) unconfirmed = undefined;
      throw error;
    });
    unconfirmed = undefined;
    onSaved(moves);
  };

  const saveInOrder = async (moves: MoveNode[]) => {
    // These may have been stored without us hearing back. Repeating them gets
    // the current version, so the newer moves don't conflict with them.
    if (unconfirmed) await saveVersion(unconfirmed);
    await saveVersion(moves);
  };

  const send = (moves: MoveNode[]) => {
    if (refused) return;
    if (saving) {
      queued = moves;
      return;
    }
    saving = true;
    void saveInOrder(moves)
      .catch((error: PostgrestError) => {
        refused = error.code === CONFLICT;
        if (!isMovesCapError(error)) return;
        // Later edits were built on the refused ones, so they go too.
        cancel();
        queued = undefined;
        onCapError(error.message);
      })
      .finally(() => {
        saving = false;
        const next = queued;
        queued = undefined;
        if (next) send(next);
      });
  };

  const cancel = () => clearTimeout(timer);

  const autosave = (moves: MoveNode[]) => {
    cancel();
    queued = undefined;
    timer = setTimeout(() => send(moves), AUTOSAVE_DELAY_MS);
  };

  return { autosave, cancel };
}

// Keeps the first render's `save` and `events`.
export function useAutosave(
  loadedVersion: number,
  save: Save,
  events: AutosaveEvents,
) {
  const [{ autosave, cancel }] = useState(() =>
    createAutosave(loadedVersion, save, events),
  );

  // A save starting after the editor closes could land after the tree is
  // reopened, making the reopened editor out of date.
  useEffect(() => cancel, [cancel]);

  return autosave;
}
