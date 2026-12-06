import type { User } from '@supabase/supabase-js';
import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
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
