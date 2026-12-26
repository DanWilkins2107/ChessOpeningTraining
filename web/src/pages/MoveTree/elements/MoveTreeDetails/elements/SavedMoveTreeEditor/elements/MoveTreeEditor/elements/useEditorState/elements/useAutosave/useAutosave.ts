import type { PostgrestError } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';
import {
  CHECK_VIOLATION,
  CONFLICT,
} from '../../../../../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';
import { supabase } from '../../../../../../../../../../../../supabase';
import type { SavedMoves } from '../../../../../../shared/SavedMoves/SavedMoves';
import {
  AUTOSAVE_DELAY_MS,
  MAX_FAILURES,
  RETRY_DELAY_MS,
} from './useAutosave.constants';

export type SaveLock = 'failed' | 'retrying' | 'conflict' | 'overwriting';

type Save = (edited: SavedMoves) => Promise<number>;

async function fetchVersion(id: string) {
  const { data, error } = await supabase
    .from('move_trees')
    .select('moves_version')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data.moves_version;
}

function createAutosave(
  id: string,
  loaded: SavedMoves,
  save: Save,
  setLock: (lock: SaveLock | undefined) => void,
) {
  let version = loaded.version;
  let lastSaved = loaded.moves;
  let failures = 0;
  let locked = false;
  let unconfirmed: MoveNode[] | undefined;
  let queued: MoveNode[] | undefined;
  let saving = false;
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
    lastSaved = moves;
  };

  const saveInOrder = async (moves: MoveNode[]) => {
    // These may have been stored without us hearing back. Repeating them gets
    // the current version, so the newer moves don't conflict with them.
    if (unconfirmed) await saveVersion(unconfirmed);
    await saveVersion(moves);
  };

  const cancel = () => {
    clearTimeout(timer);
    timer = undefined;
  };

  const sendAfter = (moves: MoveNode[], delay: number) => {
    timer = setTimeout(() => {
      timer = undefined;
      send(moves);
    }, delay);
  };

  const lock = (kind: SaveLock) => {
    locked = true;
    cancel();
    setLock(kind);
  };

  const onSaved = () => {
    failures = 0;
    locked = false;
    setLock(undefined);
  };

  const onFailed = (moves: MoveNode[], { code }: PostgrestError) => {
    if (code === CONFLICT) return lock('conflict');
    // Repeating moves that break a cap can't help.
    if (code === CHECK_VIOLATION) return;
    failures += 1;
    if (failures >= MAX_FAILURES) return lock('failed');
    // An edit made meanwhile has its own save coming.
    if (!queued && !timer)
      sendAfter(moves, RETRY_DELAY_MS * 2 ** (failures - 1));
  };

  const send = (moves: MoveNode[]) => {
    if (saving) {
      queued = moves;
      return;
    }
    saving = true;
    void saveInOrder(moves)
      .then(onSaved, (error: PostgrestError) => onFailed(moves, error))
      .finally(() => {
        saving = false;
        const next = queued;
        queued = undefined;
        if (next && !locked) send(next);
      });
  };

  const autosave = (moves: MoveNode[]) => {
    cancel();
    queued = undefined;
    sendAfter(moves, AUTOSAVE_DELAY_MS);
  };

  const retry = (moves: MoveNode[]) => {
    setLock('retrying');
    send(moves);
  };

  // Saves over whatever the other tab or device stored.
  const overwrite = async (moves: MoveNode[]) => {
    setLock('overwriting');
    try {
      version = await fetchVersion(id);
    } catch {
      return lock('failed');
    }
    unconfirmed = undefined;
    failures = 0;
    send(moves);
  };

  const revert = () => {
    onSaved();
    return lastSaved;
  };

  return { autosave, cancel, retry, revert, overwrite };
}

export function useAutosave(id: string, loaded: SavedMoves, save: Save) {
  const [lock, setLock] = useState<SaveLock>();
  const [{ autosave, cancel, retry, revert, overwrite }] = useState(() =>
    createAutosave(id, loaded, save, setLock),
  );

  // A save starting after the editor closes could land after the tree is
  // reopened, making the reopened editor out of date.
  useEffect(() => cancel, [cancel]);

  return { autosave, lock, retry, revert, overwrite };
}
