import type { User } from '@supabase/supabase-js';
import { QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, within } from '@testing-library/react';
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
  folders: { id: string; name: string; parent_id: null }[];
  move_trees: {
    id: string;
    name: string;
    side: 'white' | 'black';
    folder_id: string | null;
  }[];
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

it('lists only the move trees filed in a folder inside it', () => {
  // Given two folders, each with its own move tree, and a top-level move tree
  renderWith({
    folders: [london, { id: 'b5e2', name: 'Slav', parent_id: null }],
    move_trees: [
      { id: 'd1', name: 'Jobava', side: 'white', folder_id: 'a4f1' },
      { id: 'd2', name: 'Exchange', side: 'black', folder_id: 'b5e2' },
      moveTree,
    ],
  });

  // When the London folder is expanded
  const folder = screen.getByRole('button', { name: 'London' });
  fireEvent.click(folder);

  // Then it lists its own move tree, and no other
  const children = document.getElementById(
    folder.getAttribute('aria-controls') ?? '',
  );
  if (children === null) throw new Error('London controls no list');
  expect(
    within(children)
      .getAllByRole('link')
      .map((link) => link.textContent),
  ).toEqual([expect.stringContaining('Jobava')]);
});
