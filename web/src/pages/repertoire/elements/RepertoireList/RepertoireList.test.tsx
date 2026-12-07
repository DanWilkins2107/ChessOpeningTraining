import type { User } from '@supabase/supabase-js';
import { QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { authUserQuery } from '../../../../elements/authUserQuery/authUserQuery';
import { createQueryClient } from '../../../../elements/createQueryClient/createQueryClient';
import { REPERTOIRE_QUERY_KEY } from '../useRepertoire/useRepertoire.constants';
import { RepertoireList } from './RepertoireList';

const london = { id: 'a4f1', name: 'London', parent_id: null };
const moveTree = {
  id: 'c3d4',
  name: 'Scotch',
  side: 'white',
  folder_id: null,
} as const;

const renderWith = (repertoire: {
  folders: (typeof london)[];
  move_trees: (typeof moveTree)[];
}) => {
  const client = createQueryClient();
  // as-reason: the list reads only the user's id, and a full supabase User
  // has a dozen required fields that would mean nothing here.
  client.setQueryData(authUserQuery.queryKey, { id: 'user' } as User);
  client.setQueryData([REPERTOIRE_QUERY_KEY, 'user'], repertoire);
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <RepertoireList />
      </MemoryRouter>
    </QueryClientProvider>,
  );
};

it('says so when there are no top-level folders or move trees', () => {
  // Given an empty repertoire

  // When the list renders
  renderWith({ folders: [], move_trees: [] });

  // Then it shows the empty state
  expect(
    screen.getByRole('heading', { name: 'Nothing here yet' }),
  ).toBeInTheDocument();
});

it('lists a folder when there are no move trees', () => {
  // Given a repertoire with only a folder

  // When the list renders
  renderWith({ folders: [london], move_trees: [] });

  // Then it lists the folder, not the empty state
  expect(screen.getByRole('listitem')).toHaveTextContent('London');
  expect(screen.queryByText('Nothing here yet')).not.toBeInTheDocument();
});

it('lists a move tree when there are no folders', () => {
  // Given a repertoire with only a move tree

  // When the list renders
  renderWith({ folders: [], move_trees: [moveTree] });

  // Then it lists the move tree, not the empty state
  expect(screen.getByRole('listitem')).toHaveTextContent('Scotch');
  expect(screen.queryByText('Nothing here yet')).not.toBeInTheDocument();
});

const button = (name: string) => screen.getByRole('button', { name });

it('opens the move tree form from the empty state', () => {
  // Given an empty repertoire
  renderWith({ folders: [], move_trees: [] });

  // When the user presses Create move tree
  fireEvent.click(button('Create move tree'));

  // Then the move tree form shows in place of the empty state
  expect(screen.getByLabelText('Move tree name')).toHaveFocus();
  expect(screen.queryByText('Nothing here yet')).not.toBeInTheDocument();
});

it('returns to the empty state with Create move tree focused on cancel', () => {
  // Given the move tree form opened from the empty state
  renderWith({ folders: [], move_trees: [] });
  fireEvent.click(button('Create move tree'));

  // When the user cancels
  fireEvent.keyDown(screen.getByLabelText('Move tree name'), {
    key: 'Escape',
  });

  // Then the empty state is back, focused on Create move tree
  expect(button('Create move tree')).toHaveFocus();
});

it('returns to the empty state with Create folder focused on cancel', () => {
  // Given the folder form opened from the empty state
  renderWith({ folders: [], move_trees: [] });
  fireEvent.click(button('Create folder'));

  // When the user cancels
  fireEvent.keyDown(screen.getByLabelText('Folder name'), { key: 'Escape' });

  // Then the empty state is back, focused on Create folder
  expect(button('Create folder')).toHaveFocus();
});

it('opens the move tree form from the heading', () => {
  // Given a repertoire with a folder
  renderWith({ folders: [london], move_trees: [] });

  // When the user presses New move tree
  fireEvent.click(button('New move tree'));

  // Then the move tree form opens and the button shows it is open
  expect(screen.getByLabelText('Move tree name')).toBeInTheDocument();
  expect(button('New move tree')).toHaveAttribute('aria-expanded', 'true');
});

it('closes the move tree form when New move tree is pressed again', () => {
  // Given the move tree form open from the heading
  renderWith({ folders: [london], move_trees: [] });
  fireEvent.click(button('New move tree'));

  // When the user presses New move tree again
  fireEvent.click(button('New move tree'));

  // Then the form closes
  expect(screen.queryByLabelText('Move tree name')).not.toBeInTheDocument();
  expect(button('New move tree')).toHaveAttribute('aria-expanded', 'false');
});

it('returns focus to New move tree when the form is cancelled', () => {
  // Given the move tree form open from the heading
  renderWith({ folders: [london], move_trees: [] });
  fireEvent.click(button('New move tree'));

  // When the user cancels
  fireEvent.keyDown(screen.getByLabelText('Move tree name'), {
    key: 'Escape',
  });

  // Then focus goes back to New move tree
  expect(button('New move tree')).toHaveFocus();
});

it('swaps the folder form for the move tree form', () => {
  // Given the folder form open from the heading
  renderWith({ folders: [london], move_trees: [] });
  fireEvent.click(button('New folder'));

  // When the user presses New move tree
  fireEvent.click(button('New move tree'));

  // Then only the move tree form is open
  expect(screen.getByLabelText('Move tree name')).toHaveFocus();
  expect(screen.queryByLabelText('Folder name')).not.toBeInTheDocument();
  expect(button('New folder')).toHaveAttribute('aria-expanded', 'false');
});

it('swaps the move tree form for the folder form', () => {
  // Given the move tree form open from the heading
  renderWith({ folders: [london], move_trees: [] });
  fireEvent.click(button('New move tree'));

  // When the user presses New folder
  fireEvent.click(button('New folder'));

  // Then only the folder form is open
  expect(screen.getByLabelText('Folder name')).toHaveFocus();
  expect(screen.queryByLabelText('Move tree name')).not.toBeInTheDocument();
  expect(button('New move tree')).toHaveAttribute('aria-expanded', 'false');
});
