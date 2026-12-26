import { act, renderHook } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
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
  const { result } = renderHook(
    () => useEditorState({ moves: [move('e4')], version: 3 }, save),
    { wrapper: MemoryRouter },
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
