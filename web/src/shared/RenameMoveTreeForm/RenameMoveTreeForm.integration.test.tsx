import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { expect, it } from 'vitest';
import { supabase } from '../../supabase';
import { createTestUser } from '../../tests-shared/testUser';
import { withQueryClient } from '../../tests-shared/withQueryClient';
import { RenameMoveTreeForm } from './RenameMoveTreeForm';

const NO_TREE = '7c3e1d2a-5b4f-4e6a-9c8d-1f2e3a4b5c6d';

const renameField = () =>
  screen.getByLabelText<HTMLInputElement>('Move tree name');

const saveNameButton = () => screen.getByRole('button', { name: 'Save' });

function renderRenameForm(id = NO_TREE, refetch = () => Promise.resolve()) {
  const events: string[] = [];
  const { unmount } = render(
    withQueryClient(
      <RenameMoveTreeForm
        id={id}
        name="Italian"
        onRenamed={async () => {
          events.push('renamed');
          await refetch();
        }}
        onClose={() => {
          events.push('closed');
        }}
      />,
    ),
  );
  return { events, unmount };
}

function submitRename(name: string) {
  fireEvent.change(renameField(), { target: { value: name } });
  fireEvent.click(saveNameButton());
}

async function signedInWithItalian() {
  const renamer = await createTestUser();
  await renamer.signIn();
  const { data, error } = await supabase
    .from('move_trees')
    .insert({ name: 'Italian', side: 'white' })
    .select('id')
    .single();
  if (error) throw error;
  return data.id;
}

const storedName = async (id: string) =>
  (await supabase.from('move_trees').select('name').eq('id', id).single()).data
    ?.name;

it('stores the trimmed name, then closes', async () => {
  // Given a signed-in user renaming their move tree
  const id = await signedInWithItalian();
  const { events } = renderRenameForm(id);

  // When they save a name with surrounding spaces
  submitRename('  Giuoco Piano  ');

  // Then it is stored trimmed, and the form closes once the page has the name
  await waitFor(() => expect(events).toEqual(['renamed', 'closed']));
  expect(await storedName(id)).toBe('Giuoco Piano');
});

it('does not close again when a save finishes after the form has gone', async () => {
  // Given a saved name the page is still refetching
  const id = await signedInWithItalian();
  let finishRefetch = () => {};
  const refetching = new Promise<void>((resolve) => (finishRefetch = resolve));
  const { events, unmount } = renderRenameForm(id, () => refetching);
  submitRename('Evans Gambit');
  await waitFor(() => expect(events).toEqual(['renamed']));

  // When the form goes before that finishes
  unmount();
  finishRefetch();
  await new Promise((resolve) => setTimeout(resolve));

  // Then it doesn't ask to close, which could close a form opened since
  expect(events).toEqual(['renamed']);
});

it('shows an error and keeps the typed name when the save fails', async () => {
  // Given a signed-out visitor on the form
  const { events } = renderRenameForm();

  // When they save a name
  submitRename('Nobody else');

  // Then they can try again
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't rename your move tree, try again",
  );
  expect(renameField()).toHaveValue('Nobody else');
  expect(saveNameButton()).toBeEnabled();
  expect(events).toEqual([]);
});

it('selects the current name on opening', () => {
  // Given the form

  // When it opens
  renderRenameForm();

  // Then typing would replace the whole name
  expect(renameField()).toHaveFocus();
  expect(renameField().selectionStart).toBe(0);
  expect(renameField().selectionEnd).toBe('Italian'.length);
});

it('closes without saving when the name is unchanged', () => {
  // Given the form
  const { events } = renderRenameForm();

  // When the same name is saved
  submitRename(' Italian ');

  // Then it just closes
  expect(events).toEqual(['closed']);
});

it('disables save for a name of only spaces', () => {
  // Given the form
  renderRenameForm();

  // When only spaces are typed
  fireEvent.change(renameField(), { target: { value: '   ' } });

  // Then save is disabled
  expect(saveNameButton()).toBeDisabled();
});

it('closes on Escape', () => {
  // Given the form
  const { events } = renderRenameForm();

  // When Escape is pressed
  fireEvent.keyDown(renameField(), { key: 'Escape' });

  // Then it closes
  expect(events).toEqual(['closed']);
});
