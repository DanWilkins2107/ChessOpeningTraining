import { renderHook } from '@testing-library/react';
import { expect, it } from 'vitest';
import { withLoadedSettings } from '../../tests-shared/withLoadedSettings';
import { useBoardSettings } from './useBoardSettings';

it.each([
  { animate_pieces: true, show_move_hints: false },
  { animate_pieces: false, show_move_hints: true },
])('returns the saved settings $animate_pieces, $show_move_hints', (saved) => {
  const { result } = renderHook(useBoardSettings, {
    wrapper: ({ children }) => withLoadedSettings(children, saved),
  });

  expect(result.current).toEqual({
    animatePieces: saved.animate_pieces,
    showMoveHints: saved.show_move_hints,
  });
});
