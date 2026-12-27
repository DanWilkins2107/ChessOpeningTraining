import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import {
  leaves,
  move,
} from '../../../../../../../../../../tests-shared/moveNode';
import type { SavedMoves } from '../../../../shared/SavedMoves/SavedMoves';
import type { EditorState } from '../../shared/EditorState/EditorState';
import { AUTOSAVE_DELAY_MS } from './elements/useAutosave/useAutosave.constants';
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
  const { result } = renderHook(() =>
    useEditorState({ moves: [move('e4')], version: 3 }, save),
  );

  // When two edits are made before it renders again
  act(() => {
    const [, setState] = result.current;
    setState(add('d4'));
    setState(add('c4'));
  });

  // Then both are shown, and saved together
  const edited = [move('e4'), move('d4'), move('c4')];
  expect(result.current[0].tree).toEqual(edited);
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS));
  expect(save.mock.calls).toEqual([[{ moves: edited, version: 3 }]]);
});

it('refuses an edit over a cap, saving nothing, until one is within it', async () => {
  // Given an editor at the 1000-line cap
  const save = vi.fn(async ({ version }: SavedMoves) => version + 1);
  const full = leaves(1000);
  const { result } = renderHook(() =>
    useEditorState({ moves: full, version: 3 }, save),
  );
  const update = (change: (current: EditorState) => EditorState) => {
    let refused;
    act(() => {
      refused = result.current[1](change);
    });
    return refused;
  };

  // When another line is added
  const refused = update(add('d4'));

  // Then it isn't made or saved, and the cap is given
  expect(refused).toBe('lines');
  expect(result.current[0].tree).toBe(full);
  expect(result.current[2].shownCapError?.cap).toBe('lines');
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS));
  expect(save).not.toHaveBeenCalled();

  // And stepping through the moves keeps the error
  update((current) => ({ ...current, path: ['m0'], ply: 1 }));
  expect(result.current[2].shownCapError?.cap).toBe('lines');

  // And an edit within the cap is made and saved, and clears it
  const fewer = full.slice(1);
  expect(update((current) => ({ ...current, tree: fewer }))).toBeUndefined();
  expect(result.current[2].shownCapError).toBeUndefined();
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS));
  expect(save.mock.calls).toEqual([[{ moves: fewer, version: 3 }]]);
});
