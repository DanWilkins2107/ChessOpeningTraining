// @vitest-environment jsdom
import { PostgrestError } from '@supabase/supabase-js';
import { act, renderHook } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import {
  leaves,
  move,
} from '../../../../../../../../../../tests-shared/moveNode';
import { CONFLICT } from '../../../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';
import type { SavedMoves } from '../../../../shared/SavedMoves/SavedMoves';
import type { EditorState } from '../../shared/EditorState/EditorState';
import { AUTOSAVE_DELAY_MS } from './elements/useAutosave/elements/createAutosave/createAutosave.constants';
import { useEditorState } from './useEditorState';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

const add = (san: string) => (current: EditorState) => ({
  ...current,
  tree: [...current.tree, move(san)],
});

it('builds each edit on the one before, even between renders', async () => {
  // Given an editor on 1. e4
  const save = vi.fn(async ({ version }: SavedMoves) => version + 1);
  const { result } = renderHook(
    () =>
      useEditorState({ moves: [move('e4')], version: 3 }, save, async () => 3),
    { wrapper: MemoryRouter },
  );

  // When two edits are made before it renders again
  act(() => {
    const { setState } = result.current;
    setState(add('d4'));
    setState(add('c4'));
  });

  // Then both are shown, and saved together
  const edited = [move('e4'), move('d4'), move('c4')];
  expect(result.current.state.tree).toEqual(edited);
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS));
  expect(save.mock.calls).toEqual([[{ moves: edited, version: 3 }]]);
});

function renderFullState() {
  const save = vi.fn(async ({ version }: SavedMoves) => version + 1);
  const full = leaves(1000);
  const { result } = renderHook(
    () => useEditorState({ moves: full, version: 3 }, save, async () => 3),
    { wrapper: MemoryRouter },
  );
  return { result, save, full };
}

it('refuses an edit over a cap, saving nothing, until one is within it', async () => {
  // Given an editor at the 1000-line cap
  const { result, save, full } = renderFullState();
  const update = (change: (current: EditorState) => EditorState) => {
    let refused;
    act(() => {
      refused = result.current.setState(change);
    });
    return refused;
  };

  // When another line is added
  const refused = update(add('d4'));

  // Then it isn't made or saved, and the cap is given
  expect(refused).toBe('lines');
  expect(result.current.state.tree).toBe(full);
  expect(result.current.capError.shownCapError?.cap).toBe('lines');
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS));
  expect(save).not.toHaveBeenCalled();

  // And stepping through the moves keeps the error
  update((current) => ({ ...current, path: ['m0'], ply: 1 }));
  expect(result.current.capError.shownCapError?.cap).toBe('lines');

  // And an edit within the cap is made and saved, and clears it
  const fewer = full.slice(1);
  expect(update((current) => ({ ...current, tree: fewer }))).toBeUndefined();
  expect(result.current.capError.shownCapError).toBeUndefined();
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS));
  expect(save.mock.calls).toEqual([[{ moves: fewer, version: 3 }]]);
});

it('clears the cap error when an edit is saved without waiting', async () => {
  // Given an editor that has refused a line over the cap
  const { result, save, full } = renderFullState();
  act(() => void result.current.setState(add('d4')));
  expect(result.current.capError.shownCapError?.cap).toBe('lines');

  // When a line is removed and saved straight away
  const fewer = full.slice(1);
  await act(async () => {
    await result.current.editNow((current) => ({ ...current, tree: fewer }));
  });

  // Then the error has gone
  expect(result.current.capError.shownCapError).toBeUndefined();
  expect(save.mock.calls).toEqual([[{ moves: fewer, version: 3 }]]);
});

async function renderLockedState() {
  const save = vi.fn(async ({ version }: SavedMoves) => version + 1);
  save.mockRejectedValueOnce(
    new PostgrestError({
      code: CONFLICT,
      message: 'Changed',
      details: '',
      hint: '',
    }),
  );
  const { result } = renderHook(
    () =>
      useEditorState({ moves: [move('e4')], version: 3 }, save, async () => 8),
    { wrapper: MemoryRouter },
  );
  act(() =>
    result.current.setState((current) => ({
      ...add('d4')(current),
      path: ['d4'],
      ply: 1,
    })),
  );
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS));
  expect(result.current.lock).toBeDefined();
  save.mockClear();
  return { result, save };
}

const E4_AND_D4 = [move('e4'), move('d4')];

it('steps through the moves but ignores edits while locked', async () => {
  const { result } = await renderLockedState();

  act(() => result.current.setState(add('c4')));
  expect(result.current.state.tree).toEqual(E4_AND_D4);

  act(() => result.current.setState((current) => ({ ...current, ply: 0 })));
  expect(result.current.state).toEqual({
    tree: E4_AND_D4,
    path: ['d4'],
    ply: 0,
  });
});

it.each([
  ['retrySave', 3],
  ['overwriteSaved', 8],
] as const)('sends the moves shown on %s', async (action, version) => {
  const { result, save } = await renderLockedState();

  await act(async () => result.current[action]());

  expect(save.mock.calls).toEqual([[{ moves: E4_AND_D4, version }]]);
  expect(result.current.state.tree).toEqual(E4_AND_D4);
  expect(result.current.lock).toBeUndefined();
});

it('goes back to the saved moves, at the start, on reverting', async () => {
  // Given a locked editor on an edited move
  const { result, save } = await renderLockedState();

  // When reverting
  act(() => result.current.revertToSaved());

  // Then it is unlocked at the start of the saved moves
  expect(result.current.lock).toBeUndefined();
  expect(result.current.state).toEqual({
    tree: [move('e4')],
    path: [],
    ply: 0,
  });

  // And the next edit builds on them
  act(() => result.current.setState(add('c4')));
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS));
  expect(save.mock.calls).toEqual([
    [{ moves: [move('e4'), move('c4')], version: 3 }],
  ]);
});

it('clears a cap error on reverting', async () => {
  // Given an edit refused over a cap, then a save that locks the editor
  const save = vi.fn().mockRejectedValue(
    new PostgrestError({
      code: CONFLICT,
      message: 'Changed',
      details: '',
      hint: '',
    }),
  );
  const { result } = renderHook(
    () =>
      useEditorState({ moves: leaves(999), version: 3 }, save, async () => 8),
    { wrapper: MemoryRouter },
  );
  act(() => {
    result.current.setState(add('d4'));
    result.current.setState(add('c4'));
  });
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS));
  expect(result.current.lock).toBeDefined();
  expect(result.current.capError.shownCapError).toBeDefined();

  // When reverting
  act(() => result.current.revertToSaved());

  // Then the error goes too
  expect(result.current.capError.shownCapError).toBeUndefined();
});
