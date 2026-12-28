import { QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { expect, it } from 'vitest';
import { createQueryClient } from '../../../../../../../../elements/createQueryClient/createQueryClient';
import { createTestUser } from '../../../../../../../../tests-shared/testUser';
import { newestMoveTree } from '../../../../../../../../tests-shared/newestMoveTree';
import { CreateMoveTreeForm } from './CreateMoveTreeForm';

const createMoveTreeButton = () =>
  screen.getByRole('button', { name: 'Create' });

const moveTreeNameField = () => screen.getByLabelText('Move tree name');

function renderMoveTreeForm() {
  const events: string[] = [];
  render(
    <QueryClientProvider client={createQueryClient()}>
      <CreateMoveTreeForm
        parentFolder={null}
        modal={false}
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

async function signedInMoveTreeForm() {
  const author = await createTestUser();
  await author.signIn();
  return renderMoveTreeForm();
}

function submitMoveTree(name: string) {
  fireEvent.change(moveTreeNameField(), { target: { value: name } });
  fireEvent.click(createMoveTreeButton());
}

it('creates a white move tree by default', async () => {
  // Given a signed-in user on the form
  const events = await signedInMoveTreeForm();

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

it('creates a black move tree once switched to black', async () => {
  // Given a signed-in user on the form
  const events = await signedInMoveTreeForm();

  // When they switch to black and create a move tree
  fireEvent.click(sideSwitch('Playing White, switch to Black'));
  submitMoveTree('Caro-Kann');
  await waitFor(() => expect(events).toEqual(['created']));

  // Then it is stored as black
  expect((await newestMoveTree())?.side).toBe('black');
});

it('empties the name once the move tree is created', async () => {
  // Given a signed-in user on the form
  const events = await signedInMoveTreeForm();

  // When they create a move tree
  submitMoveTree('Benoni');
  await waitFor(() => expect(events).toEqual(['created']));

  // Then the name field is empty and create is disabled again
  expect(moveTreeNameField()).toHaveValue('');
  expect(createMoveTreeButton()).toBeDisabled();
});

it('shows a generic message when the move tree cannot be created', async () => {
  // Given a signed-out visitor on the form
  const events = renderMoveTreeForm();

  // When they create a move tree
  submitMoveTree('Nobody else');

  // Then they get a generic message and nothing is reported as created
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't create your move tree, try again",
  );
  expect(events).toEqual([]);
});

it('starts on white', () => {
  // Given the form

  // When it renders
  renderMoveTreeForm();

  // Then the switch says white is played
  expect(sideSwitch('Playing White, switch to Black')).toBeInTheDocument();
});

it('switches back to white after black', () => {
  // Given the form switched to black
  renderMoveTreeForm();
  fireEvent.click(sideSwitch('Playing White, switch to Black'));

  // When it is switched again
  fireEvent.click(sideSwitch('Playing Black, switch to White'));

  // Then white is played again
  expect(sideSwitch('Playing White, switch to Black')).toBeInTheDocument();
});

it('keeps create disabled until a name other than spaces is typed', () => {
  // Given the form
  renderMoveTreeForm();
  expect(createMoveTreeButton()).toBeDisabled();

  // When only spaces are typed
  fireEvent.change(moveTreeNameField(), { target: { value: '   ' } });

  // Then create is still disabled until a real name is typed
  expect(createMoveTreeButton()).toBeDisabled();
  fireEvent.change(moveTreeNameField(), { target: { value: 'Pirc' } });
  expect(createMoveTreeButton()).toBeEnabled();
});

it('cancels on Escape', () => {
  // Given the form
  const events = renderMoveTreeForm();

  // When Escape is pressed in the name field
  fireEvent.keyDown(moveTreeNameField(), { key: 'Escape' });

  // Then it asks to cancel
  expect(events).toEqual(['cancelled']);
});

function sideSwitch(name: string) {
  return screen.getByRole('button', { name });
}
