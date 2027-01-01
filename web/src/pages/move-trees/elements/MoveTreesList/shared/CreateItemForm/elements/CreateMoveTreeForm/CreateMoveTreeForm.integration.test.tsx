import { QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { expect, it } from 'vitest';
import { createQueryClient } from '../../../../../../../../elements/createQueryClient/createQueryClient';
import { BLACK_MOVE_4_FEN } from '../../../../../../../../tests-shared/startPosition';
import { supabase } from '../../../../../../../../supabase';
import { createTestUser } from '../../../../../../../../tests-shared/testUser';
import { newestMoveTree } from '../../../../../../../../tests-shared/newestMoveTree';
import { CreateMoveTreeForm } from './CreateMoveTreeForm';

const createMoveTreeButton = () =>
  screen.getByRole('button', { name: 'Create tree' });

const moveTreeNameField = () => screen.getByLabelText('Name');

function renderMoveTreeForm() {
  const events: string[] = [];
  render(
    <QueryClientProvider client={createQueryClient()}>
      <CreateMoveTreeForm
        parentFolder={null}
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

it('creates a black move tree once Black is picked', async () => {
  // Given a signed-in user on the form
  const events = await signedInMoveTreeForm();

  // When they pick Black and create a move tree
  fireEvent.click(screen.getByRole('radio', { name: 'Black' }));
  submitMoveTree('Caro-Kann');
  await waitFor(() => expect(events).toEqual(['created']));

  // Then it is stored as black
  expect((await newestMoveTree())?.side).toBe('black');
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

it('stores the start position of a FEN', async () => {
  // Given a signed-in user on the form
  const events = await signedInMoveTreeForm();

  // When they create a move tree from a FEN
  fireEvent.click(screen.getByRole('radio', { name: 'Use a FEN' }));
  fireEvent.change(screen.getByLabelText('FEN'), {
    target: { value: BLACK_MOVE_4_FEN },
  });
  submitMoveTree('Italian');
  await waitFor(() => expect(events).toEqual(['created']));

  // Then it is stored with that start
  const { data } = await supabase.from('move_trees').select('start_fen');
  expect(data).toEqual([{ start_fen: BLACK_MOVE_4_FEN }]);
});
