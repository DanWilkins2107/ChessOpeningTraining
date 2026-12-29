import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { withQueryClient } from '../../../../../../../../../../../../../../tests-shared/withQueryClient';
import { NewTreeDialog } from './NewTreeDialog';

afterEach(() => vi.restoreAllMocks());

const openNewTreeDialog = () => {
  const onClose = vi.fn();
  render(
    withQueryClient(
      <MemoryRouter>
        <NewTreeDialog
          source={{
            name: 'Italian Game',
            side: 'black',
            startFen: null,
            folderId: null,
            moves: [],
            line: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4'],
          }}
          onRemoveFromLastMoveOf={async () => 'saved'}
          onClose={onClose}
        />
      </MemoryRouter>,
    ),
  );
  return onClose;
};

const dialog = () => screen.getByRole('dialog', { name: 'New move tree' });
const newTreeNameField = () => screen.getByLabelText('Name');

it("starts with a name from the tree and the move, and the tree's side", () => {
  openNewTreeDialog();

  expect(dialog()).toHaveTextContent('From 3. Bc4');
  expect(newTreeNameField()).toHaveValue('Italian Game: 3. Bc4');
  expect(screen.getByRole('radio', { name: 'Black' })).toBeChecked();
});

it('needs a name', () => {
  openNewTreeDialog();

  fireEvent.change(newTreeNameField(), { target: { value: '  ' } });

  expect(screen.getByRole('button', { name: 'Create tree' })).toBeDisabled();
});

it('closes when cancelled', () => {
  const onClose = openNewTreeDialog();

  fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

  expect(onClose).toHaveBeenCalledOnce();
});

it('closes when the backdrop is clicked', () => {
  const onClose = openNewTreeDialog();

  fireEvent.mouseDown(dialog());
  fireEvent.click(dialog());

  expect(onClose).toHaveBeenCalledOnce();
});

it('stays open when a press inside it ends on the backdrop', () => {
  const onClose = openNewTreeDialog();

  fireEvent.mouseDown(newTreeNameField());
  fireEvent.click(dialog());

  expect(onClose).not.toHaveBeenCalled();
});

it('stays open while the tree is being created', async () => {
  // Given a save that hasn't finished
  const unfinished = new Promise<Response>(() => {});
  // mock-reason: a real save can't be held unfinished while the test looks.
  vi.spyOn(window, 'fetch').mockReturnValue(unfinished);
  const onClose = openNewTreeDialog();
  fireEvent.click(screen.getByRole('button', { name: 'Create tree' }));
  const cancel = screen.getByRole('button', { name: 'Cancel' });
  await vi.waitFor(() => expect(cancel).toBeDisabled());

  // When trying each way of closing it
  const escapeAllowed = fireEvent(
    dialog(),
    new Event('cancel', { cancelable: true }),
  );
  fireEvent.click(cancel);
  fireEvent.mouseDown(dialog());
  fireEvent.click(dialog());

  // Then it stays open
  expect(escapeAllowed).toBe(false);
  expect(dialog()).toHaveAttribute('closedby', 'none');
  expect(onClose).not.toHaveBeenCalled();
});

it('closes on Escape when nothing is being created', () => {
  openNewTreeDialog();

  expect(fireEvent(dialog(), new Event('cancel', { cancelable: true }))).toBe(
    true,
  );
  expect(dialog()).toHaveAttribute('closedby', 'closerequest');
});
