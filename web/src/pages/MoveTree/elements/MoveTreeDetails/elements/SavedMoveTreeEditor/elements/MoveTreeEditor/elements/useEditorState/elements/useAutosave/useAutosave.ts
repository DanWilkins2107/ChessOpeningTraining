import type { PostgrestError } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';
import {
  CHECK_VIOLATION,
  CONFLICT,
} from '../../../../../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';
import type { SavedMoves } from '../../../../../../shared/SavedMoves/SavedMoves';
import type { SaveResult } from '../../../../shared/SaveResult/SaveResult';
import { AUTOSAVE_DELAY_MS } from './useAutosave.constants';

type Save = (edited: SavedMoves) => Promise<number>;

function createAutosave(loadedVersion: number, save: Save) {
  let version = loadedVersion;
  let unconfirmed: MoveNode[] | undefined;
  // The newest edit, until it's stored.
  let unsaved: MoveNode[] | undefined;
  let queued: MoveNode[] | undefined;
  let saving: MoveNode[] | undefined;
  let saves = Promise.resolve();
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
    if (unconfirmed && unconfirmed !== moves) await saveVersion(unconfirmed);
    await saveVersion(moves);
  };

  const send = (moves: MoveNode[]) => {
    if (refused) return;
    if (saving) {
      queued = moves;
      return;
    }
    saving = moves;
    saves = saveInOrder(moves)
      .then(() => {
        if (unsaved === moves) unsaved = undefined;
      })
      .catch(({ code }: PostgrestError) => {
        refused = code === CONFLICT;
      })
      .finally(() => {
        saving = undefined;
        const next = queued;
        queued = undefined;
        if (next) send(next);
      });
  };

  const cancel = () => clearTimeout(timer);

  const autosave = (moves: MoveNode[]) => {
    cancel();
    queued = undefined;
    unsaved = moves;
    timer = setTimeout(() => send(moves), AUTOSAVE_DELAY_MS);
  };

  const isUnsaved = () => unsaved !== undefined;

  // Saves the newest edit without waiting out the delay.
  const saveNow = async (): Promise<SaveResult> => {
    cancel();
    if (unsaved && unsaved !== saving) send(unsaved);
    while (saving) await saves;
    if (!isUnsaved()) return 'saved';
    return refused ? 'conflict' : 'failed';
  };

  return { autosave, cancel, isUnsaved, saveNow };
}

export function useAutosave(loadedVersion: number, save: Save) {
  const [{ cancel, ...autosaver }] = useState(() =>
    createAutosave(loadedVersion, save),
  );

  // A save starting after the editor closes could land after the tree is
  // reopened, making the reopened editor out of date.
  useEffect(() => cancel, [cancel]);

  return autosaver;
}
