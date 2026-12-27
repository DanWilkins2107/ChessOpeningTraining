import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { authUserQuery } from '../../../../shared/authUserQuery/authUserQuery';
import { Side } from '../../../../shared/Side/Side';
import { QUERY_CLIENT_DEFAULT_OPTIONS } from '../../../../elements/createQueryClient/createQueryClient.constants';
import { buildRepertoireFolder } from '../../../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from '../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { buildUser } from '../../../../tests-shared/buildUser';
import { REPERTOIRE_QUERY_KEY } from '../../../../shared/useRepertoire/useRepertoire.constants';
import { RepertoireList } from './RepertoireList';
import { setSmallScreen } from './tests-shared/setSmallScreen';
import type { RepertoireFolder } from '../../../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../../../shared/RepertoireMoveTree/RepertoireMoveTree';

afterEach(() => {
  vi.restoreAllMocks();
  setSmallScreen(false);
});

const london = buildRepertoireFolder({ name: 'London' });
const moveTree = buildRepertoireMoveTree({ name: 'Scotch' });

const renderWith = (repertoire: {
  folders: RepertoireFolder[];
  move_trees: RepertoireMoveTree[];
}) => {
  // Not createQueryClient, which signs the user out once it finds no session.
  const client = new QueryClient({
    defaultOptions: QUERY_CLIENT_DEFAULT_OPTIONS,
  });
  client.setQueryData(authUserQuery.queryKey, buildUser({ id: 'user' }));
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

  // Then it shows the empty state, without taking focus
  expect(
    screen.getByRole('heading', { name: 'Nothing here yet' }),
  ).toBeInTheDocument();
  expect(document.body).toHaveFocus();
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
    folders: [london, buildRepertoireFolder({ id: 'b5e2', name: 'Slav' })],
    move_trees: [
      buildRepertoireMoveTree({
        id: 'd1',
        name: 'Jobava',
        folder_id: london.id,
      }),
      buildRepertoireMoveTree({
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

it.each([
  { opener: 'New move tree', label: 'Move tree name' },
  { opener: 'New folder', label: 'Folder name' },
])('closes the $opener form with Cancel', ({ opener, label }) => {
  // Given the form open from the heading
  renderWith({ folders: [london], move_trees: [] });
  fireEvent.click(button(opener));

  // When the user presses Cancel
  fireEvent.click(button('Cancel'));

  // Then the form closes, with focus back on the button that opened it
  expect(screen.queryByLabelText(label)).not.toBeInTheDocument();
  expect(button(opener)).toHaveFocus();
});

it.each(['New move tree', 'New folder'])(
  'opens %s in a modal on a small screen, and closes it with Cancel',
  (opener) => {
    // Given a small screen
    setSmallScreen(true);
    renderWith({ folders: [london], move_trees: [] });

    // When the user opens the form
    fireEvent.click(button(opener));

    // Then it's a modal, with no folder named and no row in the list
    const modal = screen.getByRole('dialog', { name: opener });
    expect(within(modal).getByLabelText('Name')).toHaveFocus();
    expect(modal).not.toHaveTextContent('In ');
    expect(screen.getAllByRole('listitem')).toHaveLength(1);

    // When they press Cancel
    fireEvent.click(button('Cancel'));

    // Then it closes
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(button(opener)).toHaveAttribute('aria-expanded', 'false');
  },
);

it('keeps the empty state behind the modal on a small screen', () => {
  // Given an empty repertoire on a small screen
  setSmallScreen(true);
  renderWith({ folders: [], move_trees: [] });

  // When the user presses Create move tree
  fireEvent.click(button('Create move tree'));

  // Then the modal opens over the empty state
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  expect(screen.getByText('Nothing here yet')).toBeInTheDocument();
});

it('keeps the modal and its name when the screen gets wider', () => {
  // Given a name typed in the modal
  setSmallScreen(true);
  renderWith({ folders: [london], move_trees: [] });
  fireEvent.click(button('New move tree'));
  fireEvent.change(screen.getByLabelText('Name'), {
    target: { value: 'Dutch' },
  });

  // When the screen gets wider and the user picks a side
  setSmallScreen(false);
  fireEvent.click(screen.getByRole('radio', { name: 'Black' }));

  // Then the modal is still open, with the name and side
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  expect(screen.getByLabelText('Name')).toHaveValue('Dutch');
  expect(screen.getByRole('radio', { name: 'Black' })).toBeChecked();
});

it('creates from the modal, which needs a name and stays open while saving', async () => {
  // Given the modal on a small screen, and a save that hasn't finished
  setSmallScreen(true);
  let finishSave = () => {};
  const saved = new Promise<Response>((resolve) => {
    finishSave = () =>
      resolve(Response.json({ id: 'new', name: 'Dutch' }, { status: 201 }));
  });
  // mock-reason: the test looks at the modal mid-save, and unit tests have no
  // server.
  const fetched = vi.spyOn(window, 'fetch').mockImplementation((input) =>
    String(input).includes('/rest/v1/move_trees')
      ? saved
      : Promise.resolve(
          Response.json({
            folders: [],
            move_trees: [{ ...moveTree, name: 'Dutch' }],
          }),
        ),
  );
  renderWith({ folders: [], move_trees: [] });
  fireEvent.click(button('Create move tree'));
  const create = within(screen.getByRole('dialog')).getByRole('button', {
    name: 'Create',
  });
  expect(create).toBeDisabled();

  // When the user names it, picks Black and creates it
  fireEvent.change(screen.getByLabelText('Name'), {
    target: { value: 'Dutch' },
  });
  fireEvent.click(screen.getByRole('radio', { name: 'Black' }));
  fireEvent.click(create);

  // Then the modal can't be closed until it has saved
  await vi.waitFor(() => expect(button('Cancel')).toBeDisabled());
  expect(create).toBeDisabled();
  expect(fetched.mock.calls[0][1]?.body).toBe(
    JSON.stringify({ folder_id: null, name: 'Dutch', side: 'black' }),
  );
  finishSave();
  expect(await screen.findByText('Dutch')).toBeInTheDocument();
  await vi.waitFor(() =>
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
  );
  expect(button('New move tree')).toHaveFocus();
});

it('says in the modal when a folder cannot be created', async () => {
  // Given the folder modal on a small screen, and a server that refuses
  setSmallScreen(true);
  // mock-reason: unit tests have no server.
  vi.spyOn(window, 'fetch').mockResolvedValue(
    Response.json({ code: '500', message: 'Server down' }, { status: 400 }),
  );
  renderWith({ folders: [london], move_trees: [] });
  fireEvent.click(button('New folder'));

  // When the user creates a folder
  fireEvent.change(screen.getByLabelText('Name'), {
    target: { value: 'Slav' },
  });
  fireEvent.click(button('Create'));

  // Then the modal stays open and says so
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't create your folder, try again",
  );
  expect(screen.getByRole('dialog')).toBeInTheDocument();
});
