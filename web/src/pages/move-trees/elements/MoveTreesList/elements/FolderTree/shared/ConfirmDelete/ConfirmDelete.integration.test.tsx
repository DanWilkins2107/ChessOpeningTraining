import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { withQueryClient } from '../../../../../../../../tests-shared/withQueryClient';
import { ConfirmDelete } from './ConfirmDelete';

afterEach(() => {
  vi.restoreAllMocks();
});

const MISSING_ID = '7c3e1d2a-5b4f-4e6a-9c8d-1f2e3a4b5c6d';

const cancelButton = () => screen.getByRole('button', { name: 'Cancel' });

const confirmDeleteButton = () =>
  screen.getByRole('button', { name: 'Delete' });

function renderConfirmation(table: 'folders' | 'move_trees' = 'folders') {
  const events: string[] = [];
  render(
    withQueryClient(
      <ConfirmDelete
        table={table}
        id={MISSING_ID}
        name="London"
        contents=""
        onDeleted={() => {
          events.push('deleted');
          return Promise.resolve();
        }}
        onClose={() => {
          events.push('closed');
        }}
      />,
    ),
  );
  return events;
}

it('asks about an empty folder without listing contents', () => {
  // Given an empty folder

  // When its confirmation opens
  renderConfirmation();

  // Then it names just the folder, with focus on Cancel
  expect(screen.getByRole('group')).toHaveTextContent(
    'Delete London? This can’t be undone.',
  );
  expect(cancelButton()).toHaveFocus();
});

it.each([
  { table: 'folders', noun: 'folder' },
  { table: 'move_trees', noun: 'move tree' },
] as const)(
  'stays open until a $noun delete finishes, then lets a failed one be retried',
  async ({ table, noun }) => {
    // Given a signed-out visitor on the confirmation
    const events = renderConfirmation(table);
    // mock-reason: calls through; only counts the requests sent.
    const requests = vi.spyOn(globalThis, 'fetch');

    // When they delete, then try everything again before it finishes
    confirmDeleteButton().focus();
    fireEvent.click(confirmDeleteButton());
    await waitFor(() =>
      expect(confirmDeleteButton()).toHaveAttribute('aria-disabled', 'true'),
    );
    expect(cancelButton()).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(confirmDeleteButton());
    fireEvent.click(cancelButton());
    fireEvent.keyDown(confirmDeleteButton(), { key: 'Escape' });

    // Then it stays open, and shows the one failure
    expect(await screen.findByRole('alert')).toHaveTextContent(
      `Couldn't delete your ${noun}, try again`,
    );
    expect(requests).toHaveBeenCalledOnce();
    expect(events).toEqual([]);

    // And focus is still on Delete, where Escape now closes it
    expect(confirmDeleteButton()).toHaveAttribute('aria-disabled', 'false');
    expect(confirmDeleteButton()).toHaveFocus();
    fireEvent.keyDown(confirmDeleteButton(), { key: 'Escape' });
    expect(events).toEqual(['closed']);
  },
);

it('closes on Cancel or Escape, and no other key', () => {
  // Given the confirmation
  const events = renderConfirmation();

  // When Tab and Escape are pressed, then Cancel
  fireEvent.keyDown(cancelButton(), { key: 'Tab' });
  fireEvent.keyDown(cancelButton(), { key: 'Escape' });
  fireEvent.click(cancelButton());

  // Then only Escape and Cancel closed it
  expect(events).toEqual(['closed', 'closed']);
});
