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
import { nextAutosaveState } from './elements/nextAutosaveState/nextAutosaveState';
import type { AutosaveEvent } from './shared/AutosaveEvent/AutosaveEvent';
import type { AutosaveState } from './shared/AutosaveState/AutosaveState';
import {
  AUTOSAVE_DELAY_MS,
  FIRST_RETRY_DELAY_MS,
  MAX_FAILURES,
} from './useAutosave.constants';

type Save = (edited: SavedMoves) => Promise<number>;

function timerOf(state: AutosaveState) {
  if (state.status === 'waiting') return state.timer;
  if (state.status === 'saving' && state.next?.status === 'waiting') {
    return state.next.timer;
  }
}

function lockOf(state: AutosaveState): SaveLock | undefined {
  if (state.status === 'locked') return { reason: state.reason, busy: false };
  if (state.status === 'lockedAndSaving') {
    return { reason: state.reason, busy: true };
  }
}

const movesBeingSaved = (state: AutosaveState) =>
  state.status === 'saving' || state.status === 'lockedAndSaving'
    ? state.moves
    : undefined;

function createAutosave(
  loaded: SavedMoves,
  save: Save,
  fetchVersion: () => Promise<number>,
  showLock: (lock: SaveLock | undefined) => void,
) {
  let state: AutosaveState = { status: 'idle' };
  let lastSaved = loaded;
  let version = loaded.version;
  let unconfirmed: MoveNode[] | undefined;
  let discarded: MoveNode[] | undefined;
  // The newest edit, until it's stored.
  let unsaved: MoveNode[] | undefined;
  let currentSave = Promise.resolve();
  let movesTooBigToSave: MoveNode[] | undefined;
  let failures = 0;
  let overwriting = false;
  let closed = false;
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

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
    // Moves the user reverted are only repeated to get the version, so another
    // revert mustn't bring them back.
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
    // These may have been stored without us hearing back. Repeating them gets
    // the current version, so the newer moves don't conflict with them.
    if (unconfirmed && unconfirmed !== moves) await saveVersion(unconfirmed);
    await saveVersion(moves);
  };

  const dispatch = (event: AutosaveEvent) => {
    const previous = state;
    state = nextAutosaveState(previous, event);
    if (state === previous) return;
    const nextTimer = timerOf(state);
    if (nextTimer !== timerOf(previous)) {
      clearTimeout(timeoutId);
      if (nextTimer) {
        timeoutId = setTimeout(() => send(nextTimer.moves), nextTimer.delay);
      }
    }
    const lock = lockOf(state);
    if (lock || lockOf(previous)) showLock(lock);
  };

  const startSaveIfNeeded = () => {
    const moves = movesBeingSaved(state);
    if (!moves) return;
    currentSave = saveInOrder(moves).then(
      () => {
        if (unsaved === moves) unsaved = undefined;
        endSave({ type: 'finished' });
      },
      (error: PostgrestError) => onFailed(moves, error),
    );
  };

  const endSave = (event: AutosaveEvent) => {
    dispatch(event);
    startSaveIfNeeded();
  };

  const onFailed = (moves: MoveNode[], { code }: PostgrestError) => {
    if (code === CONFLICT) {
      return endSave({ type: 'locked', reason: 'conflict' });
    }
    // Only an edit can fix moves that break a cap, so let the user make one.
    if (code === CHECK_VIOLATION) {
      movesTooBigToSave = moves;
      failures = 0;
      return endSave({ type: 'finished' });
    }
    failures += 1;
    if (failures >= MAX_FAILURES) {
      return endSave({ type: 'locked', reason: 'failed' });
    }
    endSave({
      type: 'failed',
      // Once the editor closes, a retry could land after the tree is reopened.
      retryDelay: closed
        ? undefined
        : FIRST_RETRY_DELAY_MS * 2 ** (failures - 1),
    });
  };

  // One save runs at a time, so moves sent during one wait for it to end.
  const requestSave = (event: AutosaveEvent) => {
    const wasSaving = movesBeingSaved(state);
    dispatch(event);
    if (!wasSaving) startSaveIfNeeded();
  };

  const send = (moves: MoveNode[]) =>
    requestSave({ type: 'saveRequested', moves, overwrites: false });

  const autosave = (moves: MoveNode[]) => {
    unsaved = moves;
    // Once the editor closes, a save could land after the tree is reopened.
    if (closed) return;
    dispatch({ type: 'edited', moves, delay: AUTOSAVE_DELAY_MS });
  };

  // Saves over whatever the other tab or device stored.
  const overwrite = (moves: MoveNode[]) => {
    overwriting = true;
    unconfirmed = undefined;
    requestSave({ type: 'saveRequested', moves, overwrites: true });
  };

  const stopCountingAsUnsaved = () => {
    unsaved = undefined;
  };

  const revert = () => {
    stopCountingAsUnsaved();
    // Back to the version these moves were saved as, so that editing them
    // can't overwrite another tab's changes unasked.
    version = lastSaved.version;
    overwriting = false;
    discarded = unconfirmed;
    failures = 0;
    dispatch({ type: 'reverted' });
    return lastSaved.moves;
  };

  const isUnsaved = () => unsaved !== undefined;

  const sendNow = (moves: MoveNode[]) => {
    if (moves === movesBeingSaved(state)) return;
    // Only the user can choose which side of a conflict to keep. Once they
    // have, these moves are saved after that.
    if (state.status === 'locked' && state.reason === 'conflict') return;
    send(moves);
  };

  const saveResult = (): SaveResult => {
    if (!isUnsaved()) return 'saved';
    if (unsaved === movesTooBigToSave) return 'tooBig';
    return lockOf(state)?.reason ?? 'failed';
  };

  // Saves the newest edit without waiting out any delay.
  const saveNow = async () => {
    dispatch({ type: 'timerCancelled' });
    if (unsaved && !closed) sendNow(unsaved);
    while (movesBeingSaved(state)) await currentSave;
    return saveResult();
  };

  const open = () => {
    closed = false;
    return () => {
      closed = true;
      dispatch({ type: 'timerCancelled' });
    };
  };

  return {
    autosave,
    retry: send,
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

  // A save starting after the editor closes could land after the tree is
  // reopened, making the reopened editor out of date.
  useEffect(() => open(), [open]);

  return { lock, ...actions };
}
