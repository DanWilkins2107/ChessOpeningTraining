import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { withDataRouter } from '../../../../../../../../tests-shared/withDataRouter';
import type { SaveResult } from '../../shared/SaveResult/SaveResult';
import { MIN_SAVING_MS } from './elements/LeaveDialog/LeaveDialog.constants';
import { LeaveGuard } from './LeaveGuard';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

function renderGuard(unsaved: boolean, result: SaveResult = 'saved') {
  const saveNow = vi.fn(async () => result);
  const { router, element } = withDataRouter(
    <LeaveGuard isUnsaved={() => unsaved} saveNow={saveNow} />,
  );
  const { unmount } = render(element);
  return {
    saveNow,
    unmount,
    leave: (to = '/move-trees') => act(() => router.navigate(to)),
    path: () => router.state.location.pathname,
  };
}

const closeTab = () =>
  window.dispatchEvent(new Event('beforeunload', { cancelable: true }));

it('lets you leave when everything is saved', async () => {
  const { leave, path, saveNow } = renderGuard(false);

  await leave();

  expect(path()).toBe('/move-trees');
  expect(saveNow).not.toHaveBeenCalled();
});

it('saves unsaved edits before leaving', async () => {
  // Given an unsaved edit
  const { leave, path } = renderGuard(true);

  // When leaving
  await leave();

  // Then it stays while the edit is saved
  expect(path()).toBe('/');
  expect(screen.getByRole('dialog')).toHaveAccessibleName(
    'Saving your changes…',
  );

  // And then leaves by itself
  await act(() => vi.advanceTimersByTimeAsync(MIN_SAVING_MS));
  expect(path()).toBe('/move-trees');
});

it('stays on the page when you keep editing', async () => {
  // Given an edit that couldn't be saved on leaving
  const { leave, path } = renderGuard(true, 'failed');
  await leave();
  await act(() => vi.advanceTimersByTimeAsync(MIN_SAVING_MS));

  // When choosing to keep editing
  fireEvent.click(screen.getByRole('button', { name: 'Keep editing' }));

  // Then the dialog closes, on the same page
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(path()).toBe('/');
});

it('does not save again when you leave again after a failed save', async () => {
  // Given an edit that couldn't be saved on leaving
  const { leave, saveNow } = renderGuard(true, 'failed');
  await leave();
  await act(() => vi.advanceTimersByTimeAsync(MIN_SAVING_MS));

  // When leaving again
  await leave();

  // Then only Retry would save again
  expect(saveNow).toHaveBeenCalledOnce();
  expect(screen.getByRole('dialog')).toHaveAccessibleName(
    "Couldn't save your changes",
  );
});

it('goes to the latest place you chose while saving', async () => {
  // Given a save still being shown
  const { leave, path, saveNow } = renderGuard(true);
  await leave();

  // When leaving for somewhere else before it finishes
  await leave('/train');
  await act(() => vi.advanceTimersByTimeAsync(MIN_SAVING_MS));

  // Then it goes there, having saved once
  expect(path()).toBe('/train');
  expect(saveNow).toHaveBeenCalledOnce();
});

it("shows the browser's warning and saves when closing the tab unsaved", () => {
  const { saveNow } = renderGuard(true);

  const closed = closeTab();

  expect(closed).toBe(false);
  expect(saveNow).toHaveBeenCalledOnce();
});

it('closes the tab without a warning when everything is saved', () => {
  const { saveNow } = renderGuard(false);

  const closed = closeTab();

  expect(closed).toBe(true);
  expect(saveNow).not.toHaveBeenCalled();
});

it('stops warning once the editor is gone', () => {
  const { unmount } = renderGuard(true);

  unmount();

  expect(closeTab()).toBe(true);
});
