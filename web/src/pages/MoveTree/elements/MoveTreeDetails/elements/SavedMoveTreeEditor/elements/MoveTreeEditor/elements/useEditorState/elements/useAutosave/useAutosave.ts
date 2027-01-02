import type { PostgrestError } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';
import {
  CHECK_VIOLATION,
  CONFLICT,
} from '../../../../../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';
import type { SavedMoves } from '../../../../../../shared/SavedMoves/SavedMoves';
import type { SaveResult } from '../../../../shared/SaveResult/SaveResult';
import type { SaveLock } from '../../../../shared/SaveLock/SaveLock';
import {
  AUTOSAVE_DELAY_MS,
  FIRST_RETRY_DELAY_MS,
  MAX_FAILURES,
} from './useAutosave.constants';

type Save = (edited: SavedMoves) => Promise<number>;

function createAutosave(
  loaded: SavedMoves,
  save: Save,
  fetchVersion: () => Promise<number>,
  showLock: (lock: SaveLock | undefined) => void,
) {
  let lastSaved = loaded;
  let version = loaded.version;
  let unconfirmed: MoveNode[] | undefined;
  let discarded: MoveNode[] | undefined;
  let unsaved: MoveNode[] | undefined;
  let queued: MoveNode[] | undefined;
  let movesBeingSaved: MoveNode[] | undefined;
  let currentSave = Promise.resolve();
  let movesTooBigToSave: MoveNode[] | undefined;
  let failures = 0;
  let lockedBy: SaveLock['reason'] | undefined;
  let overwriting = false;
  let closed = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const saveVersion = async (moves: MoveNode[]) => {
    const isRepeat = moves === unconfirmed;
    unconfirmed = moves;
    version = await save({ moves, version }).catch((error: PostgrestError) => {
      const notStored = isRepeat ? error.code === CHECK_VIOLATION : error.code;
      if (notStored) unconfirmed = undefined;
      throw error;
    });
    unconfirmed = undefined;
    lastSaved = {
      moves: moves === discarded ? lastSaved.moves : moves,
      version,
    };
    failures = 0;
  };

  const saveInOrder = async (moves: MoveNode[]) => {
    if (overwriting) {
      version = await fetchVersion();
      overwriting = false;
    }
    if (unconfirmed && unconfirmed !== moves) await saveVersion(unconfirmed);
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

  const lock = (reason: SaveLock['reason']) => {
    lockedBy = reason;
    cancel();
    showLock({ reason, busy: false });
  };

  const unlock = () => {
    failures = 0;
    lockedBy = undefined;
    showLock(undefined);
  };

  const retryLater = (moves: MoveNode[]) => {
    if (queued || timer || closed) return;
    sendAfter(moves, FIRST_RETRY_DELAY_MS * 2 ** (failures - 1));
  };

  const onFailed = (moves: MoveNode[], { code }: PostgrestError) => {
    if (code === CONFLICT) return lock('conflict');
    if (code === CHECK_VIOLATION) {
      movesTooBigToSave = moves;
      return unlock();
    }
    failures += 1;
    if (lockedBy || failures >= MAX_FAILURES) return lock('failed');
    retryLater(moves);
  };

  const send = (moves: MoveNode[]) => {
    if (movesBeingSaved) {
      queued = moves;
      return;
    }
    movesBeingSaved = moves;
    currentSave = saveInOrder(moves)
      .then(
        () => {
          if (unsaved === moves) unsaved = undefined;
          unlock();
        },
        (error: PostgrestError) => onFailed(moves, error),
      )
      .finally(() => {
        movesBeingSaved = undefined;
        const next = queued;
        queued = undefined;
        if (next && !lockedBy) send(next);
      });
  };

  const autosave = (moves: MoveNode[]) => {
    unsaved = moves;
    if (lockedBy || closed) return;
    cancel();
    queued = undefined;
    sendAfter(moves, AUTOSAVE_DELAY_MS);
  };

  const retry = (moves: MoveNode[]) => {
    showLock({ reason: 'failed', busy: true });
    send(moves);
  };

  const overwrite = (moves: MoveNode[]) => {
    showLock({ reason: 'conflict', busy: true });
    overwriting = true;
    unconfirmed = undefined;
    send(moves);
  };

  const stopCountingAsUnsaved = () => {
    unsaved = undefined;
  };

  const revert = () => {
    stopCountingAsUnsaved();
    version = lastSaved.version;
    overwriting = false;
    discarded = unconfirmed;
    unlock();
    return lastSaved.moves;
  };

  const isUnsaved = () => unsaved !== undefined;

  const sendNow = (moves: MoveNode[]) => {
    if (moves === movesBeingSaved) return;
    if (lockedBy === 'conflict' && !movesBeingSaved) return;
    if (lockedBy) retry(moves);
    else send(moves);
  };

  const saveResult = (): SaveResult => {
    if (!isUnsaved()) return 'saved';
    if (unsaved === movesTooBigToSave) return 'tooBig';
    return lockedBy ?? 'failed';
  };

  const saveNow = async () => {
    cancel();
    if (unsaved && !closed) sendNow(unsaved);
    while (movesBeingSaved) await currentSave;
    return saveResult();
  };

  const open = () => {
    closed = false;
    return () => {
      closed = true;
      cancel();
    };
  };

  return {
    autosave,
    retry,
    overwrite,
    revert,
    stopCountingAsUnsaved,
    isUnsaved,
    saveNow,
    open,
  };
}

export function useAutosave(
  loaded: SavedMoves,
  save: Save,
  fetchVersion: () => Promise<number>,
) {
  const [lock, setLock] = useState<SaveLock>();
  const [{ open, ...actions }] = useState(() =>
    createAutosave(loaded, save, fetchVersion, setLock),
  );

  useEffect(() => open(), [open]);

  return { lock, ...actions };
}
