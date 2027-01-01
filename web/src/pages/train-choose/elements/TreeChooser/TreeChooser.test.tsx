import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { QUERY_CLIENT_DEFAULT_OPTIONS } from '../../../../elements/createQueryClient/createQueryClient.constants';
import { authUserQuery } from '../../../../shared/authUserQuery/authUserQuery';
import type { SavedMoveTrees } from '../../../../shared/SavedMoveTrees/SavedMoveTrees';
import { buildMoveTreeFolder } from '../../../../shared/MoveTreeFolder/MoveTreeFolder.builder.test';
import { buildMoveTreeSummary } from '../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { CONFIDENCES_QUERY_KEY } from '../../../../shared/confidencesQuery/confidencesQuery.constants';
import { SAVED_MOVE_TREES_QUERY_KEY } from '../../../../shared/useSavedMoveTrees/useSavedMoveTrees.constants';
import { buildUser } from '../../../../tests-shared/buildUser';
import { chosenTree, move } from '../../../../tests-shared/moveNode';
import { queryWrapper } from '../../../../tests-shared/queryWrapper';
import { MOVE_TREES_WITH_MOVES_QUERY_KEY } from './shared/moveTreesWithMovesQuery/moveTreesWithMovesQuery.constants';
import { TreeChooser } from './TreeChooser';

afterEach(() => {
  vi.restoreAllMocks();
});

const filedFolder = buildMoveTreeFolder({ id: 'sicilian', name: 'Sicilian' });
const filedTree = buildMoveTreeSummary({
  id: 'najdorf',
  name: 'Najdorf',
  folder_id: 'sicilian',
});
const looseTree = buildMoveTreeSummary({ id: 'london', name: 'London' });
const scotch = buildMoveTreeSummary({ id: 'scotch', name: 'Scotch' });

const SAVED_MOVE_TREES: SavedMoveTrees = {
  folders: [filedFolder],
  move_trees: [filedTree, looseTree, scotch],
};

const renderChooser = (savedMoveTrees = SAVED_MOVE_TREES) => {
  // Not createQueryClient, which signs the user out once it finds no session.
  const client = new QueryClient({
    defaultOptions: QUERY_CLIENT_DEFAULT_OPTIONS,
  });
  client.setQueryData(authUserQuery.queryKey, buildUser({ id: 'user' }));
  client.setQueryData([SAVED_MOVE_TREES_QUERY_KEY, 'user'], savedMoveTrees);
  client.setQueryData(
    [MOVE_TREES_WITH_MOVES_QUERY_KEY, 'user'],
    [
      chosenTree('najdorf', [move('e4')]),
      chosenTree('london', [move('d4')]),
      chosenTree('scotch', []),
    ],
  );
  client.setQueryData([CONFIDENCES_QUERY_KEY, 'user'], []);
  const router = createMemoryRouter(
    [
      { path: '/train/choose', element: <TreeChooser /> },
      { path: '/train/session', element: null },
      { path: '/move-trees', element: null },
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

it('starts every load at once', async () => {
  // Given a signed-in user with nothing loaded
  // mock-reason: only the requests sent are under test, before any is answered.
  const fetchSpy = vi
    .spyOn(window, 'fetch')
    .mockImplementation(() => new Promise(() => {}));
  const client = new QueryClient();
  client.setQueryData(authUserQuery.queryKey, buildUser());

  // When the page renders
  render(<TreeChooser />, { wrapper: queryWrapper(client) });

  // Then no load waits for another's answer
  await waitFor(() =>
    expect(
      fetchSpy.mock.calls.map(([input]) => new URL(String(input)).pathname),
    ).toEqual([
      '/rest/v1/move_trees',
      '/rest/v1/rpc/get_confidences',
      '/rest/v1/rpc/get_repertoire',
    ]),
  );
});

it('opens with nothing chosen, so training cannot start', () => {
  // Given some move trees
  // When the page renders
  renderChooser();

  // Then nothing is ticked and Start training is off
  expect(everyBox()).toHaveLength(4);
  for (const box of everyBox()) expect(box).not.toBeChecked();
  expect(pageButton('Start training')).toBeDisabled();
});

it('shows how much of each move tree is learned', () => {
  // Given an untrained move tree and an empty one, outside any folder
  // When the page renders
  renderChooser();

  // Then each says so
  expect(chooserBox(/London.*0%/)).toBeInTheDocument();
  expect(chooserBox(/Scotch.*No moves/)).toBeInTheDocument();
});

it('selects everything, then clears it', () => {
  // Given some move trees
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

  // Then the session opens with those move trees, in the page's order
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

  // When the move trees reload without it
  client.setQueryData([SAVED_MOVE_TREES_QUERY_KEY, 'user'], {
    ...SAVED_MOVE_TREES,
    move_trees: [filedTree, scotch],
  });

  // Then nothing is chosen, so training cannot start
  await waitFor(() => expect(pageButton('Start training')).toBeDisabled());
  expect(screen.queryByText('London')).not.toBeInTheDocument();
});

it('sends a user with no move trees to their move trees page', () => {
  // Given a folder but no move trees
  const { router } = renderChooser({ folders: [filedFolder], move_trees: [] });

  // Then there is nothing to select or start
  expect(
    screen.getByRole('heading', { name: 'No move trees to train yet' }),
  ).toBeInTheDocument();
  expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  expect(
    screen.queryByRole('button', { name: 'Start training' }),
  ).not.toBeInTheDocument();

  // When they press Go to move trees
  fireEvent.click(pageButton('Go to move trees'));

  // Then their move trees page opens
  expect(router.state.location.pathname).toBe('/move-trees');
});

it.each(['Select all', 'All of Sicilian'])(
  'includes undrawn trees when choosing %s',
  (action) => {
    const trees = Array.from({ length: 42 }, (_, i) =>
      buildMoveTreeSummary({
        id: String(i),
        name: 'Line ' + i,
        folder_id: i < 21 ? 'sicilian' : null,
      }),
    );
    const { router } = renderChooser({
      folders: [filedFolder],
      move_trees: trees,
    });
    expect(screen.queryByText('Line 20')).toBeNull();
    expect(screen.queryByText('Line 41')).toBeNull();
    fireEvent.click(
      action === 'Select all' ? pageButton(action) : chooserBox(action),
    );
    fireEvent.click(pageButton('Start training'));
    expect(router.state.location.state).toEqual({
      chosenMoveTreeIds: trees
        .slice(0, action === 'Select all' ? 42 : 21)
        .map(({ id }) => id),
    });
  },
);

it('focuses the first new tree after each Show more', () => {
  // Given two more batches to show, the last of which removes the button
  renderChooser({
    folders: [],
    move_trees: Array.from({ length: 41 }, (_, i) =>
      buildMoveTreeSummary({ id: String(i), name: 'Line ' + i }),
    ),
  });

  // When each is shown, then its first tree has focus
  fireEvent.click(pageButton('Show more (20 of 41 shown)'));
  expect(chooserBox(/Line 20/)).toHaveFocus();
  fireEvent.click(pageButton('Show more (40 of 41 shown)'));
  expect(screen.queryByText(/Show more/)).toBeNull();
  expect(chooserBox(/Line 40/)).toHaveFocus();
});
