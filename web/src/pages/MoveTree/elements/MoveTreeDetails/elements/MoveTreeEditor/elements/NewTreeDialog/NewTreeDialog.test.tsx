import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { withQueryClient } from '../../../../../../../../tests-shared/withQueryClient';
import { NewTreeDialog } from './NewTreeDialog';

const openNewTreeDialog = () => {
  const onClose = vi.fn();
  render(
    withQueryClient(
      <MemoryRouter>
        <NewTreeDialog
          treeName="Italian Game"
          side="black"
          folderId={null}
          line={['e4', 'e5', 'Nf3', 'Nc6', 'Bc4']}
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

  expect(dialog()).toHaveTextContent('Starts from 3. Bc4');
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
