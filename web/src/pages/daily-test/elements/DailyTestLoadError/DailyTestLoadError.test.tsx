import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { DailyTestLoadError } from './DailyTestLoadError';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('reloads the page from Try again', () => {
  // Given a daily test that failed to load
  const reload = vi.fn();
  // mock-reason: jsdom can't reload, and its own location.reload can't be spied on.
  vi.stubGlobal('location', { reload });
  render(<DailyTestLoadError />);

  // When Try again is pressed
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

  // Then the page reloads
  expect(reload).toHaveBeenCalledOnce();
});
