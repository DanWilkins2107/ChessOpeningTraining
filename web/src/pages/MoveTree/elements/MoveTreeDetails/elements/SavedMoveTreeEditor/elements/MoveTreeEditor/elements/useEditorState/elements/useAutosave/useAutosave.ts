import type { PostgrestError } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';
import {
  CHECK_VIOLATION,
  CONFLICT,
} from '../../../../../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';
import type { SavedMoves } from '../../../../../../shared/SavedMoves/SavedMoves';
import { AUTOSAVE_DELAY_MS } from './useAutosave.constants';

type Save = (edited: SavedMoves) => Promise<number>;

function createAutosave(loadedVersion: number, save: Save) {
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
      const notStored = isRepeat ? error.code === CHECK_VIOLATION : error.code;
      if (notStored) unconfirmed = undefined;
      throw error;
    });
    unconfirmed = undefined;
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
      .catch(({ code }: PostgrestError) => {
        refused = code === CONFLICT;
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

export function useAutosave(loadedVersion: number, save: Save) {
  const [{ autosave, cancel }] = useState(() =>
    createAutosave(loadedVersion, save),
  );

  // A save starting after the editor closes could land after the tree is
  // reopened, making the reopened editor out of date.
  useEffect(() => cancel, [cancel]);

  return autosave;
}
