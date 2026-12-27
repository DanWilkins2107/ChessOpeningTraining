import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../../../../../tests-shared/withQueryClient';
import { ConfirmDeleteFolder } from './ConfirmDeleteFolder';

const NO_FOLDER = '7c3e1d2a-5b4f-4e6a-9c8d-1f2e3a4b5c6d';

const cancelButton = () => screen.getByRole('button', { name: 'Cancel' });

const confirmDeleteButton = () =>
  screen.getByRole('button', { name: 'Delete' });

function renderConfirmation() {
  const events: string[] = [];
  render(
    withQueryClient(
      <ConfirmDeleteFolder
        id={NO_FOLDER}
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

it('stays open until a delete finishes, then lets a failed one be retried', async () => {
  // Given a signed-out visitor on the confirmation
  const events = renderConfirmation();

  // When they delete, then press Escape before it finishes
  fireEvent.click(confirmDeleteButton());
  await waitFor(() => expect(confirmDeleteButton()).toBeDisabled());
  expect(cancelButton()).toBeDisabled();
  fireEvent.keyDown(screen.getByRole('group'), { key: 'Escape' });

  // Then it stays open, and shows the failure
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't delete your folder, try again",
  );
  expect(events).toEqual([]);
  expect(confirmDeleteButton()).toBeEnabled();
});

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
