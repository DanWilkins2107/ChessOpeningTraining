import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { ConflictActions } from './ConflictActions';

afterEach(() => {
  vi.unstubAllGlobals();
});

const conflictButton = (name: string) => screen.getByRole('button', { name });

it('discards the edits, then reloads the page to load the other version', () => {
  // Given a conflict
  const reload = vi.fn();
  const stopCountingAsUnsaved = vi.fn();
  const onOverwrite = vi.fn();
  // mock-reason: jsdom can't reload, and its own location.reload can't be spied on.
  vi.stubGlobal('location', { reload });
  render(
    <ConflictActions
      busy={false}
      onOverwrite={onOverwrite}
      stopCountingAsUnsaved={stopCountingAsUnsaved}
    />,
  );

  // When the other version is chosen
  fireEvent.click(conflictButton('Load the other version'));

  // Then the edits are dropped before the page reloads, overwriting nothing
  expect(stopCountingAsUnsaved).toHaveBeenCalledBefore(reload);
  expect(reload).toHaveBeenCalledOnce();
  expect(onOverwrite).not.toHaveBeenCalled();
});

it('overwrites to keep this version', () => {
  const onOverwrite = vi.fn();
  render(
    <ConflictActions
      busy={false}
      onOverwrite={onOverwrite}
      stopCountingAsUnsaved={() => {}}
    />,
  );

  fireEvent.click(conflictButton('Keep my version'));

  expect(onOverwrite).toHaveBeenCalledOnce();
});

it('ignores its buttons while saving, keeping the focus', () => {
  // Given Keep my version focused, then saving
  const onOverwrite = vi.fn();
  const { rerender } = render(
    <ConflictActions
      busy={false}
      onOverwrite={onOverwrite}
      stopCountingAsUnsaved={() => {}}
    />,
  );
  conflictButton('Keep my version').focus();
  rerender(
    <ConflictActions
      busy
      onOverwrite={onOverwrite}
      stopCountingAsUnsaved={() => {}}
    />,
  );
  expect(conflictButton('Saving…')).toHaveFocus();

  // When it is pressed again
  fireEvent.click(conflictButton('Saving…'));

  // Then nothing more is saved, and reloading is off
  expect(onOverwrite).not.toHaveBeenCalled();
  expect(conflictButton('Load the other version')).toBeDisabled();
});
