import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { authUserQuery } from '../../../../shared/authUserQuery/authUserQuery';
import { Side } from '../../../../shared/Side/Side';
import { QUERY_CLIENT_DEFAULT_OPTIONS } from '../../../../elements/createQueryClient/createQueryClient.constants';
import { buildMoveTreeFolder } from '../../../../shared/MoveTreeFolder/MoveTreeFolder.builder.test';
import { buildMoveTreeSummary } from '../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { buildUser } from '../../../../tests-shared/buildUser';
import { SAVED_MOVE_TREES_QUERY_KEY } from '../../../../shared/useSavedMoveTrees/useSavedMoveTrees.constants';
import { MoveTreesList } from './MoveTreesList';
import type { MoveTreeFolder } from '../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../shared/MoveTreeSummary/MoveTreeSummary';

afterEach(() => {
  vi.restoreAllMocks();
});

const london = buildMoveTreeFolder({ name: 'London' });
const moveTree = buildMoveTreeSummary({ name: 'Scotch' });

const renderWith = (savedMoveTrees: {
  folders: MoveTreeFolder[];
  move_trees: MoveTreeSummary[];
}) => {
  // Not createQueryClient, which signs the user out once it finds no session.
  const client = new QueryClient({
    defaultOptions: QUERY_CLIENT_DEFAULT_OPTIONS,
  });
  client.setQueryData(authUserQuery.queryKey, buildUser({ id: 'user' }));
  client.setQueryData([SAVED_MOVE_TREES_QUERY_KEY, 'user'], savedMoveTrees);
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <MoveTreesList />
      </MemoryRouter>
    </QueryClientProvider>,
  );
};

it('says so when there are no top-level folders or move trees', () => {
  // Given no move trees or folders

  // When the list renders
  renderWith({ folders: [], move_trees: [] });

  // Then it shows the empty state, without taking focus
  expect(
    screen.getByRole('heading', { name: 'Nothing here yet' }),
  ).toBeInTheDocument();
  expect(document.body).toHaveFocus();
});

it('lists a folder when there are no move trees', () => {
  // Given only a folder

  // When the list renders
  renderWith({ folders: [london], move_trees: [] });

  // Then it lists the folder, not the empty state
  expect(screen.getByRole('listitem')).toHaveTextContent('London');
  expect(screen.queryByText('Nothing here yet')).not.toBeInTheDocument();
});

it('lists a move tree when there are no folders', () => {
  // Given only a move tree

  // When the list renders
  renderWith({ folders: [], move_trees: [moveTree] });

  // Then it lists the move tree, not the empty state
  expect(screen.getByRole('listitem')).toHaveTextContent('Scotch');
  expect(screen.queryByText('Nothing here yet')).not.toBeInTheDocument();
});

it('lists only the move trees filed in a folder inside it', () => {
  // Given two folders, each with its own move tree, and a top-level move tree
  renderWith({
    folders: [london, buildMoveTreeFolder({ id: 'b5e2', name: 'Slav' })],
    move_trees: [
      buildMoveTreeSummary({
        id: 'd1',
        name: 'Jobava',
        folder_id: london.id,
      }),
      buildMoveTreeSummary({
        id: 'd2',
        name: 'Exchange',
        side: Side.Black,
        folder_id: 'b5e2',
      }),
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

const button = (name: string) => screen.getByRole('button', { name });

it('opens the move tree form from the empty state', () => {
  // Given no move trees or folders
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
  // Given a folder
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

  // Then the form closes, with focus back on New move tree
  expect(screen.queryByLabelText('Move tree name')).not.toBeInTheDocument();
  expect(button('New move tree')).toHaveAttribute('aria-expanded', 'false');
  expect(button('New move tree')).toHaveFocus();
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

it('keeps a reopened move tree form open when an earlier save finishes', async () => {
  // Given a move tree still saving when its form was closed, and the form
  // opened again with a new name typed in
  let finishSave = () => {};
  const saved = new Promise<Response>((resolve) => {
    finishSave = () => resolve(new Response(null, { status: 201 }));
  });
  // mock-reason: the save has to finish after the form is reopened, and unit
  // tests have no server.
  vi.spyOn(window, 'fetch').mockImplementation((input) =>
    String(input).includes('/rest/v1/move_trees')
      ? saved
      : Promise.resolve(
          Response.json({
            folders: [],
            move_trees: [{ ...moveTree, name: 'Dutch' }],
          }),
        ),
  );
  renderWith({ folders: [london], move_trees: [] });
  fireEvent.click(button('New move tree'));
  fireEvent.change(screen.getByLabelText('Move tree name'), {
    target: { value: 'Dutch' },
  });
  fireEvent.click(button('Create'));
  fireEvent.keyDown(screen.getByLabelText('Move tree name'), {
    key: 'Escape',
  });
  fireEvent.click(button('New move tree'));
  fireEvent.change(screen.getByLabelText('Move tree name'), {
    target: { value: 'Najdorf' },
  });

  // When the first save finishes and its move tree is listed
  finishSave();
  await screen.findByText('Dutch');
  await act(() => new Promise((resolve) => setTimeout(resolve)));

  // Then the reopened form is still there with its text
  expect(screen.getByLabelText('Move tree name')).toHaveValue('Najdorf');
});
