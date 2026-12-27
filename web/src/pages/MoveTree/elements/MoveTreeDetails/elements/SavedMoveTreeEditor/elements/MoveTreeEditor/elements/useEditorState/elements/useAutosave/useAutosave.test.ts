import { PostgrestError } from '@supabase/supabase-js';
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';
import { move } from '../../../../../../../../../../../../tests-shared/moveNode';
import type { SavedMoves } from '../../../../../../shared/SavedMoves/SavedMoves';
import { useAutosave } from './useAutosave';
import {
  AUTOSAVE_DELAY_MS,
  FIRST_RETRY_DELAY_MS,
  MAX_FAILURES,
} from './useAutosave.constants';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

const LOADED_VERSION = 4;
const LOADED = [move('d4')];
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

const advance = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

function renderAutosave(
  save: Save,
  { fetchVersion = async () => 0, reactStrictMode = false } = {},
) {
  const { result, unmount } = renderHook(
    () =>
      useAutosave(
        { moves: LOADED, version: LOADED_VERSION },
        save,
        fetchVersion,
      ),
    { reactStrictMode },
  );
  const edit = (moves: MoveNode[]) => result.current.autosave(moves);
  const settle = async (moves: MoveNode[]) => {
    edit(moves);
    await advance(AUTOSAVE_DELAY_MS);
  };
  const saveNow = (moves: MoveNode[]) => result.current.saveNow(moves);
  const retry = async (moves: MoveNode[]) => {
    act(() => result.current.retry(moves));
    await advance(0);
  };
  const overwrite = async (moves: MoveNode[]) => {
    act(() => result.current.overwrite(moves));
    await advance(0);
  };
  const revert = () => {
    let reverted: MoveNode[] | undefined;
    act(() => {
      reverted = result.current.revert();
    });
    return reverted;
  };
  const lock = () => result.current.lock;
  return { edit, settle, unmount, saveNow, retry, overwrite, revert, lock };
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

const ALL_RETRIES_MS = FIRST_RETRY_DELAY_MS * (2 ** (MAX_FAILURES - 1) - 1);
const SAVE_FAILED = { reason: 'failed', busy: false };
const CONFLICTED = { reason: 'conflict', busy: false };

async function renderLockedAutosave(
  error: PostgrestError,
  fetchVersion?: () => Promise<number>,
) {
  const save = vi.fn(nextVersion).mockRejectedValue(error);
  const autosave = renderAutosave(save, { fetchVersion });
  await autosave.settle(FIRST_EDIT);
  await advance(ALL_RETRIES_MS);
  save.mockReset().mockImplementation(nextVersion);
  return { ...autosave, save };
}

it('retries a failed save, waiting twice as long each time', async () => {
  // Given saves that keep failing
  const save = vi.fn(nextVersion).mockRejectedValue(TIMED_OUT);
  const { settle, lock } = renderAutosave(save);
  await settle(FIRST_EDIT);

  // When each wait passes, then one more save is sent, not a moment sooner
  for (const [retried, wait] of [1000, 2000, 4000, 8000].entries()) {
    expect(lock()).toBeUndefined();
    await advance(wait - 1);
    expect(save).toHaveBeenCalledTimes(retried + 1);
    await advance(1);
    expect(save).toHaveBeenCalledTimes(retried + 2);
  }

  // And the fifth failure locks the editor, with no more retries
  expect(lock()).toEqual(SAVE_FAILED);
  await advance(ALL_RETRIES_MS * 2);
  expect(save).toHaveBeenCalledTimes(MAX_FAILURES);
});

it('stops retrying once a retry is saved', async () => {
  // Given a save whose response is lost
  const save = vi.fn(nextVersion).mockRejectedValueOnce(LOST_RESPONSE);
  const { settle, lock } = renderAutosave(save);
  await settle(FIRST_EDIT);

  // When it is retried
  await advance(ALL_RETRIES_MS);

  // Then it is sent once more only
  expect(save.mock.calls).toEqual([
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
  ]);
  expect(lock()).toBeUndefined();
});

it('counts only failures in a row', async () => {
  // Given four failures, then a save
  const save = vi.fn(nextVersion);
  const failFourTimes = () => {
    for (let i = 1; i < MAX_FAILURES; i++)
      save.mockRejectedValueOnce(TIMED_OUT);
  };
  const { settle, lock } = renderAutosave(save);
  failFourTimes();
  await settle(FIRST_EDIT);
  await advance(ALL_RETRIES_MS);

  // When four more fail
  failFourTimes();
  await settle(SECOND_EDIT);
  await advance(ALL_RETRIES_MS - 1);

  // Then the editor is not locked
  expect(save).toHaveBeenCalledTimes(MAX_FAILURES + MAX_FAILURES - 1);
  expect(lock()).toBeUndefined();
});

it('saves a newer edit instead of retrying the older one', async () => {
  // Given a failed save, waiting to be retried
  const save = vi.fn(nextVersion).mockRejectedValueOnce(TIMED_OUT);
  const { settle } = renderAutosave(save);
  await settle(FIRST_EDIT);

  // When the moves are edited again
  await settle(SECOND_EDIT);
  await advance(ALL_RETRIES_MS);

  // Then only the newer moves are sent
  expect(save.mock.calls).toEqual([
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
    [{ moves: SECOND_EDIT, version: LOADED_VERSION }],
  ]);
});

it('leaves a failed save to the edit made while it ran', async () => {
  // Given a save in flight, and an edit half a second old
  const { save, edit, fail } = await renderMidSave();
  edit(SECOND_EDIT);
  await advance(AUTOSAVE_DELAY_MS / 2);

  // When the save fails
  await fail(TIMED_OUT);
  await advance(ALL_RETRIES_MS);

  // Then only the newer moves are sent
  expect(save).toHaveBeenCalledTimes(2);
  expect(save).toHaveBeenLastCalledWith({
    moves: SECOND_EDIT,
    version: LOADED_VERSION,
  });
});

it('does not retry a save that fails after unmounting', async () => {
  // Given a save in flight when it unmounts
  const { save, unmount, fail } = await renderMidSave();
  unmount();

  // When the save fails
  await fail(TIMED_OUT);
  await advance(ALL_RETRIES_MS);

  // Then it is not sent again
  expect(save).toHaveBeenCalledTimes(1);
});

it('still retries after strict mode mounts it twice', async () => {
  const save = vi.fn(nextVersion).mockRejectedValueOnce(TIMED_OUT);
  const { settle } = renderAutosave(save, { reactStrictMode: true });

  await settle(FIRST_EDIT);
  await advance(FIRST_RETRY_DELAY_MS);

  expect(save).toHaveBeenCalledTimes(2);
});

it('locks at once on a conflict, dropping the edit about to be saved', async () => {
  // Given a save in flight, and a newer edit
  const { save, edit, fail, lock } = await renderMidSave();
  edit(SECOND_EDIT);

  // When the save is refused as out of date
  await fail(CHANGED_ELSEWHERE);

  // Then the editor is locked and nothing else is sent
  expect(lock()).toEqual(CONFLICTED);
  await advance(ALL_RETRIES_MS);
  expect(save).toHaveBeenCalledTimes(1);
});

it('does not lock over a cap', async () => {
  const save = vi.fn(nextVersion).mockRejectedValue(OVER_A_CAP);
  const { settle, lock } = renderAutosave(save);

  for (let i = 0; i < MAX_FAILURES; i++) await settle(FIRST_EDIT);

  expect(save).toHaveBeenCalledTimes(MAX_FAILURES);
  expect(lock()).toBeUndefined();
});

it('unlocks once trying again saves', async () => {
  // Given a locked editor, and a save that takes a while
  const { save, retry, lock } = await renderLockedAutosave(TIMED_OUT);
  let finish!: (version: number) => void;
  save.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve;
    }),
  );

  // When trying again
  await retry(SECOND_EDIT);

  // Then it is busy until the latest moves are saved
  expect(lock()).toEqual({ reason: 'failed', busy: true });
  expect(save.mock.calls).toEqual([
    [{ moves: SECOND_EDIT, version: LOADED_VERSION }],
  ]);
  await act(async () => finish(LOADED_VERSION + 1));
  expect(lock()).toBeUndefined();
});

it('locks again at once when trying again fails', async () => {
  const { save, retry, lock } = await renderLockedAutosave(TIMED_OUT);
  save.mockRejectedValueOnce(TIMED_OUT);

  await retry(FIRST_EDIT);

  expect(lock()).toEqual(SAVE_FAILED);
  await advance(ALL_RETRIES_MS);
  expect(save).toHaveBeenCalledTimes(1);
});

it('allows five more failures after trying again saves', async () => {
  // Given an editor unlocked by trying again
  const { save, retry, settle, lock } = await renderLockedAutosave(TIMED_OUT);
  await retry(FIRST_EDIT);
  save.mockRejectedValue(TIMED_OUT);

  // When saves fail again
  await settle(SECOND_EDIT);

  // Then it only locks on the fifth
  await advance(ALL_RETRIES_MS - 1);
  expect(lock()).toBeUndefined();
  await advance(1);
  expect(lock()).toEqual(SAVE_FAILED);
});

it.each(['retry', 'overwrite'] as const)(
  'unlocks for an edit when the moves are over a cap on %s',
  async (action) => {
    // Given a locked editor
    const { save, settle, lock, ...actions } =
      await renderLockedAutosave(TIMED_OUT);
    save.mockRejectedValueOnce(OVER_A_CAP);

    // When the save asked for is over a cap
    await actions[action](FIRST_EDIT);

    // Then it unlocks, and the next edit is saved
    expect(lock()).toBeUndefined();
    await settle(SECOND_EDIT);
    expect(save).toHaveBeenCalledTimes(2);
  },
);

it('reverts to the moves as loaded when nothing has been saved', async () => {
  const { revert, lock } = await renderLockedAutosave(TIMED_OUT);

  expect(revert()).toBe(LOADED);

  expect(lock()).toBeUndefined();
});

it('reverts to the last moves saved', async () => {
  // Given a save, then an editor locked by the next ones failing
  const save = vi.fn(nextVersion);
  const { settle, revert } = renderAutosave(save);
  await settle(FIRST_EDIT);
  save.mockRejectedValue(TIMED_OUT);
  await settle(SECOND_EDIT);
  await advance(ALL_RETRIES_MS);

  // When reverting
  const reverted = revert();

  // Then the saved moves come back, and the next edit goes on their version
  expect(reverted).toBe(FIRST_EDIT);
  await settle(THIRD_EDIT);
  expect(save).toHaveBeenLastCalledWith({
    moves: THIRD_EDIT,
    version: LOADED_VERSION + 1,
  });
});

async function renderRevertedAfterLostResponses() {
  const autosave = await renderLockedAutosave(LOST_RESPONSE);
  autosave.revert();
  return autosave;
}

it('saves an edit made after reverting a save whose response was lost', async () => {
  // Given a revert of moves that may have been stored
  const { save, settle } = await renderRevertedAfterLostResponses();

  // When the moves are edited
  await settle(SECOND_EDIT);

  // Then the reverted moves are repeated to get the version the edit goes on
  expect(save.mock.calls).toEqual([
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
    [{ moves: SECOND_EDIT, version: LOADED_VERSION + 1 }],
  ]);
});

it('does not bring reverted moves back on reverting again', async () => {
  // Given a revert, then an edit whose own save keeps failing once the
  // reverted moves have been repeated
  const { save, settle, revert, lock } =
    await renderRevertedAfterLostResponses();
  save.mockResolvedValueOnce(LOADED_VERSION + 1).mockRejectedValue(TIMED_OUT);
  await settle(SECOND_EDIT);
  await advance(ALL_RETRIES_MS);
  expect(lock()).toEqual(SAVE_FAILED);

  // When reverting again
  const reverted = revert();

  // Then the moves first reverted to come back, and the next edit goes on the
  // version the repeat returned
  expect(reverted).toBe(LOADED);
  await settle(THIRD_EDIT);
  expect(save).toHaveBeenLastCalledWith({
    moves: THIRD_EDIT,
    version: LOADED_VERSION + 1,
  });
});

it('reverts to an edit saved since the last revert', async () => {
  // Given an edit saved after a revert, then saves that keep failing
  const { save, settle, revert } = await renderRevertedAfterLostResponses();
  await settle(SECOND_EDIT);
  save.mockRejectedValue(LOST_RESPONSE);
  await settle(THIRD_EDIT);
  await advance(ALL_RETRIES_MS);

  // When reverting again
  const reverted = revert();

  // Then that edit comes back
  expect(reverted).toBe(SECOND_EDIT);
});

const OTHER_TABS_VERSION = 8;
const fetchOtherTabsVersion = async () => OTHER_TABS_VERSION;

it("overwrites another tab's moves, then carries on from there", async () => {
  // Given a conflict with another tab's moves
  const { save, overwrite, settle, lock } = await renderLockedAutosave(
    CHANGED_ELSEWHERE,
    fetchOtherTabsVersion,
  );

  // When overwriting them, then editing again
  await overwrite(FIRST_EDIT);
  expect(lock()).toBeUndefined();
  await settle(SECOND_EDIT);

  // Then both saves go on from the other tab's version
  expect(save.mock.calls).toEqual([
    [{ moves: FIRST_EDIT, version: OTHER_TABS_VERSION }],
    [{ moves: SECOND_EDIT, version: OTHER_TABS_VERSION + 1 }],
  ]);
});

it('is busy while overwriting', async () => {
  const { overwrite, lock } = await renderLockedAutosave(
    CHANGED_ELSEWHERE,
    () => new Promise(() => {}),
  );

  await overwrite(FIRST_EDIT);

  expect(lock()).toEqual({ reason: 'conflict', busy: true });
});

it('does not repeat an unconfirmed save when overwriting', async () => {
  // Given a save whose response was lost, then refused as out of date
  const save = vi
    .fn(nextVersion)
    .mockRejectedValueOnce(LOST_RESPONSE)
    .mockRejectedValueOnce(CHANGED_ELSEWHERE);
  const { settle, overwrite } = renderAutosave(save, {
    fetchVersion: fetchOtherTabsVersion,
  });
  await settle(FIRST_EDIT);
  await settle(SECOND_EDIT);
  save.mockClear();

  // When overwriting with the latest moves
  await overwrite(SECOND_EDIT);

  // Then only those are sent
  expect(save.mock.calls).toEqual([
    [{ moves: SECOND_EDIT, version: OTHER_TABS_VERSION }],
  ]);
});

it('conflicts again when the moves change again while overwriting', async () => {
  const { save, overwrite, lock } =
    await renderLockedAutosave(CHANGED_ELSEWHERE);
  save.mockRejectedValueOnce(CHANGED_ELSEWHERE);

  await overwrite(FIRST_EDIT);

  expect(lock()).toEqual(CONFLICTED);
});

async function renderVersionNotLoaded() {
  const fetchVersion = vi
    .fn(fetchOtherTabsVersion)
    .mockRejectedValueOnce(LOST_RESPONSE);
  const autosave = await renderLockedAutosave(CHANGED_ELSEWHERE, fetchVersion);
  await autosave.overwrite(FIRST_EDIT);
  return autosave;
}

async function renderOverwriteNotSaved() {
  const autosave = await renderLockedAutosave(
    CHANGED_ELSEWHERE,
    fetchOtherTabsVersion,
  );
  autosave.save.mockRejectedValueOnce(TIMED_OUT);
  await autosave.overwrite(FIRST_EDIT);
  return autosave;
}

it.each([
  ['the version not loading', renderVersionNotLoaded],
  ['the overwrite not saving', renderOverwriteNotSaved],
])('still overwrites on trying again after %s', async (_, renderFailed) => {
  // Given an overwrite that failed
  const { save, retry, lock } = await renderFailed();
  expect(lock()).toEqual(SAVE_FAILED);

  // When trying again
  await retry(FIRST_EDIT);

  // Then it saves over the other tab's version
  expect(save).toHaveBeenLastCalledWith({
    moves: FIRST_EDIT,
    version: OTHER_TABS_VERSION,
  });
  expect(lock()).toBeUndefined();
});

it.each([
  ['the version not loading', renderVersionNotLoaded],
  ['the overwrite not saving', renderOverwriteNotSaved],
])('stops overwriting on reverting after %s', async (_, renderFailed) => {
  // Given an overwrite that failed
  const { save, revert, settle } = await renderFailed();

  // When reverting, then editing
  revert();
  await settle(SECOND_EDIT);

  // Then the edit goes on the version loaded, so it can't overwrite unasked
  expect(save).toHaveBeenLastCalledWith({
    moves: SECOND_EDIT,
    version: LOADED_VERSION,
  });
});

it('saves at once when asked, instead of after the second', async () => {
  // Given an edit just made
  const save = vi.fn(nextVersion);
  const { edit, saveNow } = renderAutosave(save);
  edit(FIRST_EDIT);

  // When it is saved now
  expect(await saveNow(FIRST_EDIT)).toBe('saved');

  // Then it is sent once only
  await advance(AUTOSAVE_DELAY_MS * 5);
  expect(save.mock.calls).toEqual([
    [{ moves: FIRST_EDIT, version: LOADED_VERSION }],
  ]);
});

it('waits for the save in flight before saving now', async () => {
  // Given a save in flight
  const { save, saveNow, finish } = await renderMidSave();

  // When a newer edit is saved now, and the first save finishes
  const saved = saveNow(SECOND_EDIT);
  expect(save).toHaveBeenCalledTimes(1);
  await finish(5);

  // Then the newer edit is saved after it
  expect(save).toHaveBeenLastCalledWith({ moves: SECOND_EDIT, version: 5 });
  await finish(6);
  expect(await saved).toBe('saved');
});

it('says when saving now fails, and still retries it', async () => {
  const save = vi.fn(nextVersion).mockRejectedValueOnce(TIMED_OUT);
  const { saveNow } = renderAutosave(save);

  expect(await saveNow(FIRST_EDIT)).toBe('failed');

  await advance(FIRST_RETRY_DELAY_MS);
  expect(save).toHaveBeenCalledTimes(2);
});

it('sends nothing when asked to save now while locked', async () => {
  const { save, saveNow } = await renderLockedAutosave(CHANGED_ELSEWHERE);

  expect(await saveNow(SECOND_EDIT)).toBe('conflict');

  expect(save).not.toHaveBeenCalled();
});

it('sends nothing for an edit made after unmounting', async () => {
  // Given an editor that has closed
  const save = vi.fn(nextVersion);
  const { edit, saveNow, unmount } = renderAutosave(save);
  unmount();

  // When an edit is made and saved now
  edit(FIRST_EDIT);
  expect(await saveNow(FIRST_EDIT)).toBe('failed');

  // Then it is not sent, even later
  await advance(AUTOSAVE_DELAY_MS * 5);
  expect(save).not.toHaveBeenCalled();
});

it.each([
  ['conflict', CHANGED_ELSEWHERE],
  ['tooBig', OVER_A_CAP],
])("says '%s' when saving now fails for good", async (result, error) => {
  const save = vi.fn(nextVersion).mockRejectedValueOnce(error);
  const { saveNow } = renderAutosave(save);

  expect(await saveNow(FIRST_EDIT)).toBe(result);

  await advance(ALL_RETRIES_MS);
  expect(save).toHaveBeenCalledOnce();
});

it('saves now after a retry that is already running', async () => {
  // Given a locked editor, with the user's retry in flight
  const { save, saveNow, retry } = await renderLockedAutosave(TIMED_OUT);
  let finish!: (version: number) => void;
  save.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve;
    }),
  );
  await retry(FIRST_EDIT);

  // When a newer edit is saved now, and the retry works
  const saved = saveNow(SECOND_EDIT);
  await act(async () => finish(5));

  // Then the newer edit is saved after it
  expect(await saved).toBe('saved');
  expect(save).toHaveBeenLastCalledWith({ moves: SECOND_EDIT, version: 5 });
});
