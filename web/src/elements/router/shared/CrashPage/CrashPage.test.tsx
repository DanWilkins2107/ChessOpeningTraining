import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { CrashPage } from './CrashPage';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('reloads the page from its button', () => {
  // Given the crash page
  const reload = vi.fn();
  // mock-reason: jsdom can't reload, and its own location.reload can't be spied on.
  vi.stubGlobal('location', { reload });
  render(<CrashPage />);

  // When Reload page is pressed
  fireEvent.click(screen.getByRole('button', { name: 'Reload page' }));

  // Then the page reloads
  expect(reload).toHaveBeenCalledOnce();
});
