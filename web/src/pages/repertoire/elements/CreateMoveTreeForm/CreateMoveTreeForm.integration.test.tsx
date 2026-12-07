import { QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { expect, it } from 'vitest';
import { createQueryClient } from '../../../../elements/createQueryClient/createQueryClient';
import { supabase } from '../../../../supabase';
import { createTestUser } from '../../../../tests-shared/testUser';
import { CreateMoveTreeForm } from './CreateMoveTreeForm';

const createButton = () => screen.getByRole('button', { name: 'Create' });

const nameField = () => screen.getByLabelText('Move tree name');

function renderForm() {
  const events: string[] = [];
  render(
    <QueryClientProvider client={createQueryClient()}>
      <CreateMoveTreeForm
        folderId={null}
        onCreated={() => {
          events.push('created');
        }}
        onCancel={() => {
          events.push('cancelled');
        }}
      />
    </QueryClientProvider>,
  );
  return events;
}

async function signedInForm() {
  const author = await createTestUser();
  await author.signIn();
  return renderForm();
}

function submitMoveTree(name: string) {
  fireEvent.change(nameField(), { target: { value: name } });
  fireEvent.click(createButton());
}

const newestMoveTree = async () =>
  (
    await supabase
      .from('move_trees')
      .select('folder_id, name, side')
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
  ).data;

it('creates a white move tree by default', async () => {
  // Given a signed-in user on the form
  const events = await signedInForm();

  // When they create a move tree without picking a side
  submitMoveTree('Scotch');
  await waitFor(() => expect(events).toEqual(['created']));

  // Then it is stored as white, outside any folder
  expect(await newestMoveTree()).toEqual({
    folder_id: null,
    name: 'Scotch',
    side: 'white',
  });
});

it('creates a black move tree once black is picked', async () => {
  // Given a signed-in user on the form
  const events = await signedInForm();

  // When they pick black and create a move tree
  fireEvent.click(screen.getByRole('radio', { name: 'Black' }));
  submitMoveTree('Caro-Kann');
  await waitFor(() => expect(events).toEqual(['created']));

  // Then it is stored as black
  expect((await newestMoveTree())?.side).toBe('black');
});

it('empties the name once the move tree is created', async () => {
  // Given a signed-in user on the form
  const events = await signedInForm();

  // When they create a move tree
  submitMoveTree('Benoni');
  await waitFor(() => expect(events).toEqual(['created']));

  // Then the name field is empty and create is disabled again
  expect(nameField()).toHaveValue('');
  expect(createButton()).toBeDisabled();
});

it('shows a generic message when the move tree cannot be created', async () => {
  // Given a signed-out visitor on the form
  const events = renderForm();

  // When they create a move tree
  submitMoveTree('Nobody else');

  // Then they get a generic message and nothing is reported as created
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't create your move tree, try again",
  );
  expect(events).toEqual([]);
});

it('starts on white, with the tile showing a white pawn', () => {
  // Given the form

  // When it renders
  renderForm();

  // Then white is picked and the tile shows the white pawn
  expect(screen.getByRole('radio', { name: 'White' })).toBeChecked();
  expect(screen.getByRole('radio', { name: 'Black' })).not.toBeChecked();
  expect(screen.getByRole('img', { name: 'white pawn' })).toBeInTheDocument();
});

it('shows a black pawn on the tile once black is picked', () => {
  // Given the form
  renderForm();

  // When black is picked
  fireEvent.click(screen.getByRole('radio', { name: 'Black' }));

  // Then the tile shows the black pawn
  expect(screen.getByRole('radio', { name: 'Black' })).toBeChecked();
  expect(screen.getByRole('img', { name: 'black pawn' })).toBeInTheDocument();
});

it('keeps create disabled until a name other than spaces is typed', () => {
  // Given the form
  renderForm();
  expect(createButton()).toBeDisabled();

  // When only spaces are typed
  fireEvent.change(nameField(), { target: { value: '   ' } });

  // Then create is still disabled until a real name is typed
  expect(createButton()).toBeDisabled();
  fireEvent.change(nameField(), { target: { value: 'Pirc' } });
  expect(createButton()).toBeEnabled();
});

it('caps the name at 100 characters and focuses it', () => {
  // Given the form

  // When it renders
  renderForm();

  // Then the name field has focus and takes no more than 100 characters
  expect(nameField()).toHaveFocus();
  expect(nameField()).toHaveAttribute('maxlength', '100');
});

it('cancels on Escape', () => {
  // Given the form
  const events = renderForm();

  // When Escape is pressed in the name field
  fireEvent.keyDown(nameField(), { key: 'Escape' });

  // Then it asks to cancel
  expect(events).toEqual(['cancelled']);
});

it('does not cancel on other keys', () => {
  // Given the form
  const events = renderForm();

  // When another key is pressed in the name field
  fireEvent.keyDown(nameField(), { key: 'Enter' });

  // Then it does not cancel
  expect(events).toEqual([]);
});
