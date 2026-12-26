import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { QUERY_CLIENT_DEFAULT_OPTIONS } from '../../../../elements/createQueryClient/createQueryClient.constants';
import { authUserQuery } from '../../../../shared/authUserQuery/authUserQuery';
import type { Repertoire } from '../../../../shared/Repertoire/Repertoire';
import { buildRepertoireFolder } from '../../../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from '../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { REPERTOIRE_QUERY_KEY } from '../../../../shared/useRepertoire/useRepertoire.constants';
import { buildUser } from '../../../../tests-shared/buildUser';
import { TreeChooser } from './TreeChooser';

const filedFolder = buildRepertoireFolder({ id: 'sicilian', name: 'Sicilian' });
const filedTree = buildRepertoireMoveTree({
  id: 'najdorf',
  name: 'Najdorf',
  folder_id: 'sicilian',
});
const looseTree = buildRepertoireMoveTree({ id: 'london', name: 'London' });
const scotch = buildRepertoireMoveTree({ id: 'scotch', name: 'Scotch' });

const REPERTOIRE: Repertoire = {
  folders: [filedFolder],
  move_trees: [filedTree, looseTree, scotch],
};

const renderChooser = (repertoire = REPERTOIRE) => {
  // Not createQueryClient, which signs the user out once it finds no session.
  const client = new QueryClient({
    defaultOptions: QUERY_CLIENT_DEFAULT_OPTIONS,
  });
  client.setQueryData(authUserQuery.queryKey, buildUser({ id: 'user' }));
  client.setQueryData([REPERTOIRE_QUERY_KEY, 'user'], repertoire);
  const router = createMemoryRouter(
    [
      { path: '/train/choose', element: <TreeChooser /> },
      { path: '/train/session', element: null },
      { path: '/repertoire', element: null },
    ],
    { initialEntries: ['/train/choose'] },
  );
  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return { client, router };
};

const pageButton = (name: string) => screen.getByRole('button', { name });
const chooserBox = (name: string | RegExp) =>
  screen.getByRole('checkbox', { name });
const everyBox = () => screen.getAllByRole('checkbox', { hidden: true });

it('opens with nothing chosen, so training cannot start', () => {
  // Given a repertoire
  // When the page renders
  renderChooser();

  // Then nothing is ticked and Start training is off
  expect(everyBox()).toHaveLength(4);
  for (const box of everyBox()) expect(box).not.toBeChecked();
  expect(pageButton('Start training')).toBeDisabled();
});

it('selects everything, then clears it', () => {
  // Given a repertoire
  renderChooser();

  // When everything is selected
  fireEvent.click(pageButton('Select all'));

  // Then every box is ticked, those in closed folders included
  for (const box of everyBox()) expect(box).toBeChecked();

  // When it is cleared
  fireEvent.click(pageButton('Clear all'));

  // Then nothing is ticked
  for (const box of everyBox()) expect(box).not.toBeChecked();
  expect(pageButton('Select all')).toBeInTheDocument();
});

it('starts training with only the ticked move trees', () => {
  // Given a ticked folder and a ticked move tree
  const { router } = renderChooser();
  fireEvent.click(chooserBox(/Scotch/));
  fireEvent.click(chooserBox('All of Sicilian'));

  // When training is started
  fireEvent.click(pageButton('Start training'));

  // Then the session opens with those move trees, in the repertoire's order
  expect(router.state.location.pathname).toBe('/train/session');
  expect(router.state.location.state).toEqual({
    chosenMoveTreeIds: ['najdorf', 'scotch'],
  });
});

it('drops a ticked move tree that has since been deleted', async () => {
  // Given London is the only ticked move tree
  const { client } = renderChooser();
  fireEvent.click(chooserBox(/London/));
  expect(pageButton('Start training')).toBeEnabled();

  // When the repertoire reloads without it
  client.setQueryData([REPERTOIRE_QUERY_KEY, 'user'], {
    ...REPERTOIRE,
    move_trees: [filedTree, scotch],
  });

  // Then nothing is chosen, so training cannot start
  await waitFor(() => expect(pageButton('Start training')).toBeDisabled());
  expect(screen.queryByText('London')).not.toBeInTheDocument();
});

it('sends a user with no move trees to their repertoire', () => {
  // Given a repertoire with a folder but no move trees
  const { router } = renderChooser({ folders: [filedFolder], move_trees: [] });

  // Then there is nothing to select or start
  expect(
    screen.getByRole('heading', { name: 'No move trees to train yet' }),
  ).toBeInTheDocument();
  expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  expect(
    screen.queryByRole('button', { name: 'Start training' }),
  ).not.toBeInTheDocument();

  // When they press Go to repertoire
  fireEvent.click(pageButton('Go to repertoire'));

  // Then their repertoire opens
  expect(router.state.location.pathname).toBe('/repertoire');
});
