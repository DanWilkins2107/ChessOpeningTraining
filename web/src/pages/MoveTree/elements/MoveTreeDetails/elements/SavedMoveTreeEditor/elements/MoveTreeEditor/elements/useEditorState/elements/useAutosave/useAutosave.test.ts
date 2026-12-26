import { PostgrestError } from '@supabase/supabase-js';
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';
import { move } from '../../../../../../../../../../../../tests-shared/moveNode';
import type { SavedMoves } from '../../../../../../shared/SavedMoves/SavedMoves';
import { advance } from '../../../../../../../../../../tests-shared/advance';
import { useAutosave } from './useAutosave';
import { AUTOSAVE_DELAY_MS } from './useAutosave.constants';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

const LOADED_VERSION = 4;
const FIRST_EDIT = [move('e4')];
const SECOND_EDIT = [move('e4', move('e5'))];
const THIRD_EDIT = [move('e4', move('e5', move('Nf3')))];

const failedWith = (code: string) =>
  new PostgrestError({ code, message: 'Failed', details: '', hint: '' });
const LOST_RESPONSE = failedWith('');
const OVER_A_CAP = failedWith('23514');
const TIMED_OUT = failedWith('57014');
const CHANGED_ELSEWHERE = failedWith('PT409');

type Save = (edited: SavedMoves) => Promise<number>;

const nextVersion: Save = async ({ version }) => version + 1;

function renderAutosave(save: Save) {
  const { result, unmount } = renderHook(() =>
    useAutosave(LOADED_VERSION, save),
  );
  const edit = (moves: MoveNode[]) => result.current.autosave(moves);
  const settle = async (moves: MoveNode[]) => {
    edit(moves);
    await advance(AUTOSAVE_DELAY_MS);
  };
  return {
    edit,
    settle,
    unmount,
    isUnsaved: () => result.current.isUnsaved(),
    saveNow: () => result.current.saveNow(),
  };
}

async function renderMidSave() {
  const pending: {
    resolve: (version: number) => void;
    reject: (error: PostgrestError) => void;
  }[] = [];
  const save = vi.fn<Save>(
    () =>
      new Promise((resolve, reject) => {
        pending.push({ resolve, reject });
      }),
  );
  const autosave = renderAutosave(save);
  await autosave.settle(FIRST_EDIT);
  return {
    ...autosave,
    save,
    finish: (version: number) =>
      act(async () => pending.shift()!.resolve(version)),
    fail: (error: PostgrestError) =>
      act(async () => pending.shift()!.reject(error)),
  };
}

async function saveThreeEdits(...failures: PostgrestError[]) {
  const save = vi.fn(nextVersion);
  failures.forEach((failure) => save.mockRejectedValueOnce(failure));
  const { settle } = renderAutosave(save);
  await settle(FIRST_EDIT);
  await settle(SECOND_EDIT);
  await settle(THIRD_EDIT);
  return save;
}

it('saves nothing until there is an edit', async () => {
  const save = vi.fn(nextVersion);
  renderAutosave(save);

  await advance(AUTOSAVE_DELAY_MS * 5);

  expect(save).not.toHaveBeenCalled();
});

it('saves a second after the last edit, once', async () => {
  // Given an edit, then another just under a second later
  const save = vi.fn(nextVersion);
  const { edit } = renderAutosave(save);
  edit(FIRST_EDIT);
  await advance(AUTOSAVE_DELAY_MS - 1);
  edit(SECOND_EDIT);

  // When just under a second passes after the second edit
  await advance(AUTOSAVE_DELAY_MS - 1);

  // Then nothing is saved yet
  expect(save).not.toHaveBeenCalled();

  // And the latest moves alone are saved once the second is up
  await advance(1);
  expect(save.mock.calls).toEqual([
    [{ moves: SECOND_EDIT, version: LOADED_VERSION }],
  ]);
});

it('bases each save on the version the last one returned', async () => {
  // Given a save that returned version 9
  const save = vi.fn(nextVersion).mockResolvedValueOnce(9);
  const { settle } = renderAutosave(save);
  await settle(FIRST_EDIT);

  // When the moves are edited again
  await settle(SECOND_EDIT);

  // Then that save is based on version 9
  expect(save.mock.calls).toEqual([
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
    [{ moves: SECOND_EDIT, version: 9 }],
  ]);
});

it('runs one save at a time, saving newer edits after it', async () => {
  // Given a save in flight
  const { save, settle, finish } = await renderMidSave();

  // When two more edits settle while it runs
  await settle(SECOND_EDIT);
  await settle(THIRD_EDIT);

  // Then no other save starts
  expect(save).toHaveBeenCalledTimes(1);

  // And the latest moves are saved once it finishes
  await finish(5);
  expect(save).toHaveBeenCalledTimes(2);
  expect(save).toHaveBeenLastCalledWith({ moves: THIRD_EDIT, version: 5 });
});

it('waits for the second after an edit made while a save runs', async () => {
  // Given a settled edit waiting on a save, and a newer one just made
  const { save, settle, edit, finish } = await renderMidSave();
  await settle(SECOND_EDIT);
  edit(THIRD_EDIT);

  // When the save finishes before the newer edit settles
  await finish(5);

  // Then only the newer moves are saved, once their own second is up
  expect(save).toHaveBeenCalledTimes(1);
  await advance(AUTOSAVE_DELAY_MS);
  expect(save).toHaveBeenCalledTimes(2);
  expect(save).toHaveBeenLastCalledWith({ moves: THIRD_EDIT, version: 5 });
});

it('does not start a save after unmounting', async () => {
  // Given an edit made less than a second ago
  const save = vi.fn(nextVersion);
  const { edit, unmount } = renderAutosave(save);
  edit(FIRST_EDIT);

  // When it unmounts
  unmount();

  // Then the edit is not saved
  await advance(AUTOSAVE_DELAY_MS * 5);
  expect(save).not.toHaveBeenCalled();
});

it('still saves a settled edit after unmounting mid-save', async () => {
  // Given a settled edit waiting on a save
  const { save, settle, unmount, finish } = await renderMidSave();
  await settle(SECOND_EDIT);

  // When it unmounts and the save finishes
  unmount();
  await finish(5);

  // Then the waiting edit is saved
  expect(save).toHaveBeenLastCalledWith({ moves: SECOND_EDIT, version: 5 });
});

it('saves only the newer moves after a save the database turned down', async () => {
  // Given a save over a cap
  const save = vi.fn(nextVersion).mockRejectedValueOnce(OVER_A_CAP);
  const { settle } = renderAutosave(save);
  await settle(FIRST_EDIT);

  // When nothing is edited, nothing is retried
  await advance(AUTOSAVE_DELAY_MS * 5);
  expect(save).toHaveBeenCalledTimes(1);

  // And the next edit is saved, from the same version
  await settle(SECOND_EDIT);
  expect(save.mock.calls).toEqual([
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
    [{ moves: SECOND_EDIT, version: LOADED_VERSION }],
  ]);
});

it('repeats a save whose response was lost before saving newer moves', async () => {
  // When a save's response is lost, and the moves are edited twice more
  const save = await saveThreeEdits(LOST_RESPONSE);

  // Then it is repeated, once, to get the version the newer moves go on
  expect(save.mock.calls).toEqual([
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
    [{ moves: SECOND_EDIT, version: LOADED_VERSION + 1 }],
    [{ moves: THIRD_EDIT, version: LOADED_VERSION + 2 }],
  ]);
});

it('repeats it again after a repeat the database turned down', async () => {
  // When a save's response is lost, then its repeat times out
  const save = await saveThreeEdits(LOST_RESPONSE, TIMED_OUT);

  // Then the next edit repeats it again before saving the newer moves
  expect(save.mock.calls).toEqual([
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
    [{ moves: THIRD_EDIT, version: LOADED_VERSION + 1 }],
  ]);
});

it('stops repeating it once a repeat is over a cap', async () => {
  // When a save's response is lost, then its repeat is over a cap
  const save = await saveThreeEdits(LOST_RESPONSE, OVER_A_CAP);

  // Then the next edit saves the newer moves without repeating it
  expect(save.mock.calls).toEqual([
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
    [{ moves: THIRD_EDIT, version: LOADED_VERSION }],
  ]);
});

it('stops saving once a save is refused as out of date', async () => {
  // Given a save in flight, with a settled edit waiting on it
  const { save, settle, fail } = await renderMidSave();
  await settle(SECOND_EDIT);

  // When it is refused, and the moves are edited again
  await fail(CHANGED_ELSEWHERE);
  await settle(THIRD_EDIT);

  // Then neither edit is sent
  expect(save).toHaveBeenCalledTimes(1);
});

it('counts an edit as unsaved until its save finishes', async () => {
  // Given nothing edited, then an edit
  const { edit, isUnsaved } = renderAutosave(nextVersion);
  expect(isUnsaved()).toBe(false);
  edit(FIRST_EDIT);
  expect(isUnsaved()).toBe(true);

  // When it is saved
  await advance(AUTOSAVE_DELAY_MS);

  // Then nothing is unsaved
  expect(isUnsaved()).toBe(false);
});

it('stays unsaved when an edit is made during a save', async () => {
  // Given an edit made while the one before is being saved
  const { edit, finish, isUnsaved } = await renderMidSave();
  edit(SECOND_EDIT);

  // When that save finishes
  await finish(5);

  // Then the newer edit is still unsaved
  expect(isUnsaved()).toBe(true);
});

it('saves now without waiting the second, and only once', async () => {
  // Given an edit just made
  const save = vi.fn(nextVersion);
  const { edit, saveNow, isUnsaved } = renderAutosave(save);
  edit(FIRST_EDIT);

  // When it is saved now
  const result = await saveNow();

  // Then it is stored, and not saved again when the second is up
  expect(result).toBe('saved');
  expect(isUnsaved()).toBe(false);
  await advance(AUTOSAVE_DELAY_MS);
  expect(save.mock.calls).toEqual([
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
  ]);
});

it('has nothing to save now when nothing is unsaved', async () => {
  const save = vi.fn(nextVersion);
  const { saveNow } = renderAutosave(save);

  expect(await saveNow()).toBe('saved');
  expect(save).not.toHaveBeenCalled();
});

it('waits for a save already sending the newest edit', async () => {
  // Given the newest edit being saved
  const { save, saveNow, finish } = await renderMidSave();

  // When it is saved now, and the save finishes
  const result = saveNow();
  await finish(5);

  // Then it isn't sent twice
  expect(await result).toBe('saved');
  expect(save).toHaveBeenCalledTimes(1);
});

it('waits for the newest edit to be saved after an older one', async () => {
  // Given a newer edit made while the one before is being saved
  const { save, edit, saveNow, finish } = await renderMidSave();
  edit(SECOND_EDIT);

  // When it is saved now
  let result: string | undefined;
  void saveNow().then((value) => (result = value));
  await finish(5);

  // Then it waits for the newer edit too
  expect(save).toHaveBeenLastCalledWith({ moves: SECOND_EDIT, version: 5 });
  expect(result).toBeUndefined();
  await finish(6);
  expect(result).toBe('saved');
});

it('repeats a failed save once when saved now', async () => {
  // Given a save whose response was lost
  const save = vi.fn(nextVersion).mockRejectedValueOnce(LOST_RESPONSE);
  const { edit, saveNow, isUnsaved } = renderAutosave(save);
  edit(FIRST_EDIT);
  expect(await saveNow()).toBe('failed');
  expect(isUnsaved()).toBe(true);

  // When it is saved now again
  const result = await saveNow();

  // Then the same moves are sent once more
  expect(result).toBe('saved');
  expect(save.mock.calls).toEqual([
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
  ]);
});

it('reports a conflict, without sending the moves again', async () => {
  // Given a save refused as out of date
  const save = vi.fn(nextVersion).mockRejectedValueOnce(CHANGED_ELSEWHERE);
  const { edit, saveNow, isUnsaved } = renderAutosave(save);
  edit(FIRST_EDIT);
  expect(await saveNow()).toBe('conflict');

  // When it is saved now again
  const result = await saveNow();

  // Then it is still a conflict, and still unsaved
  expect(result).toBe('conflict');
  expect(isUnsaved()).toBe(true);
  expect(save).toHaveBeenCalledTimes(1);
});
