import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { advance } from '../../../../../../../../../../tests-shared/advance';
import type { SaveResult } from '../../../../shared/SaveResult/SaveResult';
import { LeaveDialog } from './LeaveDialog';
import { MIN_SAVING_MS } from './LeaveDialog.constants';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

const dialogButton = (name: string) => screen.getByRole('button', { name });
const buttons = () =>
  screen.getAllByRole('button').map(({ textContent }) => textContent);

function renderDialog(...results: SaveResult[]) {
  const saveNow = vi.fn<() => Promise<SaveResult>>();
  results.forEach((result) => saveNow.mockResolvedValueOnce(result));
  const onLeave = vi.fn();
  const onStay = vi.fn();
  const { unmount } = render(
    <LeaveDialog saveNow={saveNow} onLeave={onLeave} onStay={onStay} />,
  );
  return { saveNow, onLeave, onStay, unmount };
}

it('shows a quick save for half a second, then leaves', async () => {
  // Given a save that finishes at once
  const { onLeave } = renderDialog('saved');

  // When just under half a second passes
  await advance(MIN_SAVING_MS - 1);

  // Then it still says it is saving
  expect(screen.getByRole('dialog')).toHaveAccessibleName(
    'Saving your changes…',
  );
  expect(buttons()).toEqual(['Leave anyway', 'Keep editing']);
  expect(dialogButton('Keep editing')).toHaveFocus();
  expect(onLeave).not.toHaveBeenCalled();

  // And it leaves once the half second is up
  await advance(1);
  expect(onLeave).toHaveBeenCalledOnce();
});

it.each<SaveResult>(['failed', 'tooBig'])(
  "offers a retry on '%s', and leaves once one works",
  async (result) => {
    // Given a save that failed
    const { saveNow, onLeave } = renderDialog(result, 'saved');
    await advance(MIN_SAVING_MS);
    expect(screen.getByRole('dialog')).toHaveAccessibleName(
      "Couldn't save your changes",
    );
    expect(buttons()).toEqual(['Retry', 'Leave anyway', 'Keep editing']);
    expect(dialogButton('Retry')).toHaveFocus();
    expect(onLeave).not.toHaveBeenCalled();

    // When it is retried
    fireEvent.click(dialogButton('Retry'));

    // Then it saves again, and leaves
    expect(screen.getByRole('dialog')).toHaveAccessibleName(
      'Saving your changes…',
    );
    await advance(MIN_SAVING_MS);
    expect(saveNow).toHaveBeenCalledTimes(2);
    expect(onLeave).toHaveBeenCalledOnce();
  },
);

it('offers no retry when the moves were changed elsewhere', async () => {
  const { onLeave } = renderDialog('conflict');

  await advance(MIN_SAVING_MS);

  expect(screen.getByRole('dialog')).toHaveAccessibleName(
    'Edited somewhere else',
  );
  expect(buttons()).toEqual(['Leave anyway', 'Keep editing']);
  expect(dialogButton('Keep editing')).toHaveFocus();
  expect(onLeave).not.toHaveBeenCalled();
});

it('leaves without saving when asked to', () => {
  const { onLeave } = renderDialog('failed');

  fireEvent.click(dialogButton('Leave anyway'));

  expect(onLeave).toHaveBeenCalledOnce();
});

it('closes the dialog, returning focus, when you keep editing', () => {
  const { onStay } = renderDialog('failed');
  const dialog = screen.getByRole('dialog');

  fireEvent.click(dialogButton('Keep editing'));

  expect(dialog).not.toHaveAttribute('open');
  expect(onStay).toHaveBeenCalledOnce();
});

it('stays when closed with Escape', () => {
  const { onStay } = renderDialog('failed');

  // Escape makes the browser close the dialog, which jsdom doesn't do.
  fireEvent(screen.getByRole('dialog'), new Event('close'));

  expect(onStay).toHaveBeenCalledOnce();
});

it('does not leave when the save finishes after choosing to stay', async () => {
  // Given a save still being shown
  const { onLeave, unmount } = renderDialog('saved');

  // When the dialog closes before the half second is up
  unmount();
  await advance(MIN_SAVING_MS);

  // Then it doesn't leave
  expect(onLeave).not.toHaveBeenCalled();
});

it('keeps key presses from the page behind', () => {
  // Given a page listening for keys
  const onKeyDown = vi.fn();
  window.addEventListener('keydown', onKeyDown);
  renderDialog('failed');

  // When an arrow key is pressed in the dialog
  fireEvent.keyDown(dialogButton('Keep editing'), { key: 'ArrowLeft' });

  // Then the page doesn't hear it
  window.removeEventListener('keydown', onKeyDown);
  expect(onKeyDown).not.toHaveBeenCalled();
});
