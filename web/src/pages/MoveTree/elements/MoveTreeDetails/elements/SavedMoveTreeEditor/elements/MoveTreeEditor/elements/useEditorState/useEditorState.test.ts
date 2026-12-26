import { PostgrestError } from '@supabase/supabase-js';
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { move } from '../../../../../../../../../../tests-shared/moveNode';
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

const CAP_MESSAGE = 'Moves can have at most 1000 lines';
const CAP_ERROR = new PostgrestError({
  code: '23514',
  message: CAP_MESSAGE,
  details: '',
  hint: '',
});

const settle = () => act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS));

function renderEditorState() {
  const save = vi.fn(async ({ version }: SavedMoves) => version + 1);
  const { result } = renderHook(() =>
    useEditorState({ moves: [move('e4', move('e5'))], version: 3 }, save),
  );
  const update = (change: (current: EditorState) => EditorState) =>
    act(() => result.current[1](change));
  return { save, update, editor: () => result.current };
}

it('goes back to the last saved moves when a save is over a cap', async () => {
  // Given 1. d4 saved since loading
  const { save, update, editor } = renderEditorState();
  update(add('d4'));
  await settle();

  // When the next save, of two more moves, is over a cap
  save.mockRejectedValueOnce(CAP_ERROR);
  update(add('c4'));
  update(() => ({
    tree: [move('e4', move('e5', move('Nf3'))), move('d4'), move('c4')],
    path: ['e4', 'e5', 'Nf3'],
    ply: 3,
  }));
  await settle();

  // Then both are undone, and the board is as far along its line as it can be
  expect(editor()[0]).toEqual({
    tree: [move('e4', move('e5')), move('d4')],
    path: ['e4', 'e5'],
    ply: 2,
  });
  expect(editor()[2].current?.message).toBe(CAP_MESSAGE);
});

it('leaves the board where it is if its line was not undone', async () => {
  const { save, update, editor } = renderEditorState();
  save.mockRejectedValueOnce(CAP_ERROR);
  update((current) => ({ ...add('d4')(current), path: ['e4', 'e5'], ply: 1 }));

  await settle();

  expect(editor()[0]).toMatchObject({ path: ['e4', 'e5'], ply: 1 });
});

it('saves the next edit without the undone one, then drops the message', async () => {
  // Given an edit undone for being over a cap
  const { save, update, editor } = renderEditorState();
  save.mockRejectedValueOnce(CAP_ERROR);
  update(add('d4'));
  await settle();

  // When another edit is made
  update(add('c4'));
  expect(editor()[2].current?.message).toBe(CAP_MESSAGE);
  await settle();

  // Then it alone is saved, and the message has gone
  expect(save).toHaveBeenLastCalledWith({
    moves: [move('e4', move('e5')), move('c4')],
    version: 3,
  });
  expect(editor()[2].current).toBeUndefined();
});
