import { act, renderHook } from '@testing-library/react';
import { expect, it } from 'vitest';
import { useCommentText } from './useCommentText';

function renderCommentText(saved: string) {
  const { result, rerender } = renderHook(useCommentText, {
    initialProps: saved,
  });
  const type = (text: string, comment = text) => {
    act(() => result.current[1](text));
    rerender(comment);
  };
  return { type, undoTo: rerender, text: () => result.current[0] };
}

it('goes back to the saved comment when what was typed is undone', () => {
  // Given a comment typed over a saved one
  const { type, undoTo, text } = renderCommentText('Best by test');
  type('Best');
  expect(text()).toBe('Best');

  // When it is undone
  undoTo('Best by test');

  // Then the text is the saved one again
  expect(text()).toBe('Best by test');
});

it('keeps blank text as typed, though it counts as no comment', () => {
  const { type, text } = renderCommentText('Best');

  type('  ', '');

  expect(text()).toBe('  ');
});
