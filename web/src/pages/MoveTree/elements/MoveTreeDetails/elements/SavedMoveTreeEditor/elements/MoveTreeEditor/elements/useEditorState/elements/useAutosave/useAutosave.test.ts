import { PostgrestError } from '@supabase/supabase-js';
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';
import { move } from '../../../../../../../../../../../../tests-shared/moveNode';
import type { SavedMoves } from '../../../../../../shared/SavedMoves/SavedMoves';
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

const failedWith = (code: string, message = 'Failed') =>
  new PostgrestError({ code, message, details: '', hint: '' });
const LOST_RESPONSE = failedWith('');
const OVER_A_CAP = failedWith('23514', 'Moves can have at most 1000 lines');
const TIMED_OUT = failedWith('57014');
const CHANGED_ELSEWHERE = failedWith('PT409');

type Save = (edited: SavedMoves) => Promise<number>;

const nextVersion: Save = async ({ version }) => version + 1;

const advance = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

function renderAutosave(save: Save) {
  const onSaved = vi.fn();
  const onCapError = vi.fn();
  const { result, unmount } = renderHook(() =>
    useAutosave(LOADED_VERSION, save, { onSaved, onCapError }),
  );
  const edit = (moves: MoveNode[]) => result.current(moves);
  const settle = async (moves: MoveNode[]) => {
    edit(moves);
    await advance(AUTOSAVE_DELAY_MS);
  };
  return { edit, settle, unmount, onSaved, onCapError };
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

it('reports each save, including the repeat of one whose response was lost', async () => {
  // Given a save whose response is lost
  const save = vi.fn(nextVersion).mockRejectedValueOnce(LOST_RESPONSE);
  const { settle, onSaved, onCapError } = renderAutosave(save);
  await settle(FIRST_EDIT);
  expect(onSaved).not.toHaveBeenCalled();

  // When the next edit repeats it, then saves the newer moves
  await settle(SECOND_EDIT);

  // Then both are reported, in order
  expect(onSaved.mock.calls).toEqual([[FIRST_EDIT], [SECOND_EDIT]]);
  expect(onCapError).not.toHaveBeenCalled();
});

it('reports a cap error, dropping an edit made since', async () => {
  // Given a save in flight, and a newer edit that hasn't settled
  const { save, edit, fail, onSaved, onCapError } = await renderMidSave();
  edit(SECOND_EDIT);

  // When the save is over a cap
  await fail(OVER_A_CAP);
  await advance(AUTOSAVE_DELAY_MS * 5);

  // Then its message is reported, and the newer edit is never sent
  expect(onCapError).toHaveBeenCalledExactlyOnceWith(
    'Moves can have at most 1000 lines',
  );
  expect(onSaved).not.toHaveBeenCalled();
  expect(save).toHaveBeenCalledTimes(1);
});

it('drops a settled edit waiting on a save that is over a cap', async () => {
  const { save, settle, fail } = await renderMidSave();
  await settle(SECOND_EDIT);

  await fail(OVER_A_CAP);

  expect(save).toHaveBeenCalledTimes(1);
});

it.each([
  ['whose response was lost', LOST_RESPONSE],
  ['that timed out', TIMED_OUT],
  ['refused as out of date', CHANGED_ELSEWHERE],
])('does not report a save %s as over a cap', async (_case, error) => {
  const { fail, onCapError } = await renderMidSave();

  await fail(error);

  expect(onCapError).not.toHaveBeenCalled();
});
