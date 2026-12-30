import { act, fireEvent, screen, within } from '@testing-library/react';
import { afterEach, beforeAll, expect, it, vi } from 'vitest';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { pickFromRowMenu } from '../../tests-shared/pickFromRowMenu';
import { failRequestsTo } from '../../tests-shared/failRequestsTo';
import { insertRow } from '../../tests-shared/insertRow';
import { move } from '../../tests-shared/moveNode';
import { submitMoveTreeRename } from '../../tests-shared/submitMoveTreeRename';
import { pathOf, renderAt } from '../../tests-shared/renderAt';
import { registerTestUser } from '../../tests-shared/testUser';

const moveTreeOwner = registerTestUser();
const otherUser = registerTestUser();
let mainLineId = '';

beforeAll(async () => {
  const client = await moveTreeOwner.signedInClient();
  const { data, error } = await client
    .from('move_trees')
    .insert({ name: 'Main line', side: 'black' })
    .select('id')
    .single();
  if (error) throw error;
  mainLineId = data.id;
});

afterEach(() => {
  vi.restoreAllMocks();
});

const isMoveTreeRequest = (input: RequestInfo | URL) =>
  String(input).includes('/rest/v1/move_trees');

const selectOf = (input: RequestInfo | URL) =>
  new URL(String(input)).searchParams.get('select');

const isDetailsRequest = (input: RequestInfo | URL) =>
  isMoveTreeRequest(input) &&
  selectOf(input) === 'name,side,start_fen,folder_id';

const moveTreeLayout = () =>
  screen.queryByRole('region', { name: 'Move tree' });

const placeholderBoard = () =>
  screen.queryByRole('status', { name: 'Loading board' });

const panelTabs = () =>
  screen.queryByRole('tablist', { name: 'Move tree panel' });

async function expectAlertBesideBoard(message: string) {
  await vi.waitFor(() =>
    expect(screen.getByRole('alert')).toHaveTextContent(message),
  );
  expect(moveTreeLayout()).toBeInTheDocument();
  expect(placeholderBoard()).toBeInTheDocument();
}

const boardSquare = (name: string) =>
  screen.getByRole('gridcell', { name: new RegExp(`^${name}`) });

async function playOnBoard(from: string, to: string) {
  await act(async () => {
    fireEvent.click(boardSquare(from));
  });
  await act(async () => {
    fireEvent.click(boardSquare(to));
  });
}

async function renderPageAt(path: string) {
  let memoryRouter!: ReturnType<typeof renderAt>;
  await act(async () => {
    memoryRouter = renderAt(path);
  });
  return memoryRouter;
}

function spyOnMoveTreeRequests() {
  // mock-reason: the requests sent are the assertion. Every call is real.
  const fetch = vi.spyOn(window, 'fetch');
  const requests = () =>
    fetch.mock.calls.flatMap(([input], index) =>
      isMoveTreeRequest(input) ? [{ input, index }] : [],
    );
  return {
    requests,
    async answered() {
      await vi.waitFor(() => expect(requests()).not.toEqual([]));
      await act(() =>
        Promise.all(
          requests().map(({ index }) => fetch.mock.results[index]!.value),
        ),
      );
    },
  };
}

function stallMoveTreeRequests() {
  const realFetch = window.fetch;
  // mock-reason: the local server answers too fast to see the loading state
  // in between. Other requests are sent for real.
  vi.spyOn(window, 'fetch').mockImplementation((input, init) =>
    isMoveTreeRequest(input) ? new Promise(() => {}) : realFetch(input, init),
  );
}

function holdRequests(
  isHeld: (input: RequestInfo | URL, init?: RequestInit) => boolean,
) {
  const realFetch = window.fetch;
  let release!: () => void;
  const released = new Promise<void>((resolve) => {
    release = resolve;
  });
  // mock-reason: the local server answers too fast to act before its answer.
  // Held requests are sent for real once released, and others straight away.
  vi.spyOn(window, 'fetch').mockImplementation(async (input, init) => {
    if (isHeld(input, init)) await released;
    return realFetch(input, init);
  });
  return release;
}

it('shows the layout with a placeholder board and the panel tabs while the move tree loads', async () => {
  // Given a signed-in owner, and move tree requests left unanswered
  await moveTreeOwner.signIn();
  stallMoveTreeRequests();

  // When their move tree page renders
  await renderPageAt(`/tree/${mainLineId}`);

  // Then it shows the layout straight away, with a placeholder board and the
  // panel tabs
  expect(moveTreeLayout()).toBeInTheDocument();
  expect(placeholderBoard()).toBeInTheDocument();
  expect(panelTabs()).toBeInTheDocument();
});

it('shows the move tree name, its start position from its side, and the panel tabs once it loads', async () => {
  await moveTreeOwner.signIn();

  await renderPageAt(`/tree/${mainLineId}`);

  expect(
    await screen.findByRole('heading', { level: 1, name: 'Main line' }),
  ).toBeInTheDocument();
  const board = await screen.findByRole('grid', { name: 'Chess board' });
  expect(
    within(board).getAllByRole('gridcell')[0]!.getAttribute('aria-label'),
  ).toBe('h1, white rook');
  expect(moveTreeLayout()).toBeInTheDocument();
  expect(placeholderBoard()).not.toBeInTheDocument();
  expect(panelTabs()).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('requests the name, side, start FEN and folder, then the moves, once each', async () => {
  // Given a signed-in owner
  await moveTreeOwner.signIn();
  const moveTreeRequests = spyOnMoveTreeRequests();

  // When their move tree page renders and loads
  await renderPageAt(`/tree/${mainLineId}`);
  await screen.findByRole('grid', { name: 'Chess board' });
  await moveTreeRequests.answered();

  // Then it requested the name, side, start FEN and folder, and then the moves, apart
  expect(
    moveTreeRequests
      .requests()
      .map(({ input }) =>
        Object.fromEntries(new URL(String(input)).searchParams),
      ),
  ).toEqual([
    { select: 'name,side,start_fen,folder_id', id: `eq.${mainLineId}` },
    { select: 'moves,moves_version', id: `eq.${mainLineId}` },
  ]);
});

it('reopens with moves saved elsewhere since it was last open', async () => {
  // Given a move tree opened, then left
  await moveTreeOwner.signIn();
  const client = await moveTreeOwner.signedInClient();
  const { data, error } = await client
    .from('move_trees')
    .insert({ name: 'Two tabs', side: 'white', moves: [move('e4')] })
    .select('id')
    .single();
  if (error) throw error;
  const memoryRouter = await renderPageAt(`/tree/${data.id}`);
  await screen.findByRole('button', { name: '1. e4' });
  await act(() => memoryRouter.navigate('/tree/ab12'));

  // When newer moves are saved in another tab, and it is opened again
  const saved = await client
    .from('move_trees')
    .update({ moves: [move('d4')] })
    .eq('id', data.id);
  if (saved.error) throw saved.error;
  await act(() => memoryRouter.navigate(`/tree/${data.id}`));

  // Then the editor starts from the newer moves
  expect(
    await screen.findByRole('button', { name: '1. d4' }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole('button', { name: '1. e4' }),
  ).not.toBeInTheDocument();
});

it('opens at the last move only when gone to as a new tree', async () => {
  // Given a move tree holding 1. e4 e5, opened from its address
  await moveTreeOwner.signIn();
  const client = await moveTreeOwner.signedInClient();
  const { data, error } = await client
    .from('move_trees')
    .insert({
      name: 'New tree',
      side: 'white',
      moves: [move('e4', move('e5'))],
    })
    .select('id')
    .single();
  if (error) throw error;
  const memoryRouter = await renderPageAt(`/tree/${data.id}`);
  const lastMove = () => screen.findByRole('button', { name: '1... e5' });
  expect(await lastMove()).not.toHaveAttribute('aria-current', 'true');

  // When it is left, then gone to as a new tree
  await act(() => memoryRouter.navigate('/tree/ab12'));
  await act(() =>
    memoryRouter.navigate(`/tree/${data.id}`, {
      state: { openAtLastMove: true },
    }),
  );

  // Then it is on its last move
  expect(await lastMove()).toHaveAttribute('aria-current', 'true');
});

async function openOwnTree(moves: MoveNode[]) {
  await moveTreeOwner.signIn();
  const client = await moveTreeOwner.signedInClient();
  const { data, error } = await client
    .from('move_trees')
    .insert({ name: 'Open game', side: 'white', moves })
    .select('id')
    .single();
  if (error) throw error;
  const expectStored = (stored: MoveNode[]) =>
    vi.waitFor(
      async () => {
        const row = await client
          .from('move_trees')
          .select('moves')
          .eq('id', data.id)
          .single();
        expect(row.data?.moves).toEqual(stored);
      },
      { timeout: 5000, interval: 200 },
    );
  const saveElsewhere = async (saved: MoveNode[]) => {
    const { error: saveError } = await client
      .from('move_trees')
      .update({ moves: saved })
      .eq('id', data.id);
    if (saveError) throw saveError;
  };
  await renderPageAt(`/tree/${data.id}`);
  return { expectStored, saveElsewhere };
}

it('saves each edit, one after another', async () => {
  // Given a signed-in owner on 1. e4 in a move tree of theirs
  const { expectStored } = await openOwnTree([move('e4')]);
  fireEvent.click(await screen.findByRole('button', { name: '1. e4' }));

  // When e5 is played
  await playOnBoard('e7', 'e5');

  // Then it is saved
  await expectStored([move('e4', move('e5'))]);

  // And so is deleting it again
  fireEvent.click(screen.getByRole('button', { name: 'Editing tools' }));
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
  await expectStored([move('e4')]);
}, 15_000);

it('shuts the editing tools once a new tree is created and they stay', async () => {
  // Given a new tree just created from 1. e4
  await openOwnTree([move('e4')]);
  fireEvent.click(await screen.findByRole('button', { name: '1. e4' }));
  const toggle = screen.getByRole('button', { name: 'Editing tools' });
  fireEvent.click(toggle);
  fireEvent.click(screen.getByRole('button', { name: 'New tree' }));
  fireEvent.click(screen.getByRole('button', { name: 'Create tree' }));
  const stay = await screen.findByRole('button', { name: 'Stay here' });
  expect(toggle).toHaveAttribute('aria-expanded', 'true');

  // When staying
  fireEvent.click(stay);

  // Then the tools are shut, and their heading has the focus
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(toggle).toHaveFocus();
});

it('keeps this version over moves saved elsewhere, once asked to', async () => {
  // Given a move tree on 1. e4, since changed in another tab
  const { expectStored, saveElsewhere } = await openOwnTree([move('e4')]);
  fireEvent.click(await screen.findByRole('button', { name: '1. e4' }));
  await saveElsewhere([move('d4')]);

  // When e5 is played, then nothing is overwritten
  await playOnBoard('e7', 'e5');
  const keep = await screen.findByRole(
    'button',
    { name: 'Keep my version' },
    { timeout: 5000 },
  );
  await expectStored([move('d4')]);

  // And keeping this version saves it and turns editing back on
  fireEvent.click(keep);
  await expectStored([move('e4', move('e5'))]);
  await vi.waitFor(() =>
    expect(screen.queryByRole('alert')).not.toBeInTheDocument(),
  );
}, 15_000);

it.each([
  ['a move tree that does not exist', () => crypto.randomUUID()],
  ["another user's move tree", () => mainLineId],
])('shows not found, asking once, for %s', async (_, moveTreeId) => {
  // Given a signed-in stranger to the move tree
  await otherUser.signIn();
  const moveTreeRequests = spyOnMoveTreeRequests();

  // When they open it
  await renderPageAt(`/tree/${moveTreeId()}`);

  // Then it shows not found beside the placeholder board, after a single
  // request for its details
  await expectAlertBesideBoard('Move tree not found');
  expect(
    moveTreeRequests.requests().filter(({ input }) => isDetailsRequest(input)),
  ).toHaveLength(1);
});

it('shows a load error when the request fails', async () => {
  // Given a signed-in owner, and move tree requests failing on the server
  await moveTreeOwner.signIn();
  failRequestsTo('/rest/v1/move_trees');

  // When their move tree page renders
  await renderPageAt(`/tree/${mainLineId}`);

  // Then it shows the load error beside the placeholder board
  await expectAlertBesideBoard("Couldn't load this move tree, try again");
});

it('says so when the board settings fail to load, and tries again on the next visit', async () => {
  // Given a signed-in owner whose settings fail to load
  await moveTreeOwner.signIn();
  failRequestsTo('/rest/v1/profiles');

  // When their move tree page renders
  const memoryRouter = await renderPageAt(`/tree/${mainLineId}`);

  // Then it says so beside the placeholder board
  await expectAlertBesideBoard("Couldn't load all the settings, try again");

  // When the server recovers and they come back to it
  vi.restoreAllMocks();
  await act(() => memoryRouter.navigate('/move-trees'));
  await act(() => memoryRouter.navigate(`/tree/${mainLineId}`));

  // Then it loads
  expect(
    await screen.findByRole('heading', { name: 'Main line' }),
  ).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it("shows not found, without asking, for an id that isn't a move tree id", async () => {
  // Given a signed-in owner
  await moveTreeOwner.signIn();
  const moveTreeRequests = spyOnMoveTreeRequests();

  // When they open a malformed move tree id
  await renderPageAt('/tree/ab12');

  // Then it shows not found beside the placeholder board, without requesting
  // the move tree
  await expectAlertBesideBoard('Move tree not found');
  expect(moveTreeRequests.requests()).toEqual([]);
});

it('asks again, as the new user, when the user changes', async () => {
  // Given the owner's move tree loaded
  await moveTreeOwner.signIn();
  const moveTreeRequests = spyOnMoveTreeRequests();
  await renderPageAt(`/tree/${mainLineId}`);
  await moveTreeRequests.answered();

  // When a different user signs in
  await act(() => otherUser.signIn());

  // Then it shows not found, since the move tree isn't theirs
  await vi.waitFor(() =>
    expect(screen.getByRole('alert')).toHaveTextContent('Move tree not found'),
  );
});

it('asks again when the move tree changes', async () => {
  // Given one move tree loaded
  await moveTreeOwner.signIn();
  const moveTreeRequests = spyOnMoveTreeRequests();
  const memoryRouter = await renderPageAt(`/tree/${mainLineId}`);
  await moveTreeRequests.answered();

  // When the user moves to a move tree that does not exist
  await act(() => memoryRouter.navigate(`/tree/${crypto.randomUUID()}`));

  // Then it shows not found
  await vi.waitFor(() =>
    expect(screen.getByRole('alert')).toHaveTextContent('Move tree not found'),
  );
});

it('shows the new name once the move tree is renamed', async () => {
  // Given a signed-in owner on a move tree of theirs
  const client = await moveTreeOwner.signedInClient();
  const { data, error } = await client
    .from('move_trees')
    .insert({ name: 'Slav', side: 'black' })
    .select('id')
    .single();
  if (error) throw error;
  await moveTreeOwner.signIn();
  await renderPageAt(`/tree/${data.id}`);

  // When they rename it
  await screen.findByRole('heading', { name: 'Slav' });
  pickFromRowMenu('Slav', 'Rename');
  submitMoveTreeRename('Semi-Slav');

  // Then the title changes
  expect(
    await screen.findByRole('heading', { level: 1, name: 'Semi-Slav' }),
  ).toBeInTheDocument();
});

it('returns to the move trees list after deleting the open tree', async () => {
  const client = await moveTreeOwner.signedInClient();
  const { data, error } = await client
    .from('move_trees')
    .insert({ name: 'French', side: 'white' })
    .select('id')
    .single();
  if (error) throw error;
  await moveTreeOwner.signIn();
  const router = await renderPageAt(`/tree/${data.id}`);
  await screen.findByRole('heading', { name: 'French' });

  await playOnBoard('e2', 'e4');
  pickFromRowMenu('French', 'Delete');
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

  await vi.waitFor(() => expect(pathOf(router)).toBe('/move-trees'));
  const remaining = await client
    .from('move_trees')
    .select('id')
    .eq('id', data.id);
  expect(remaining.error).toBeNull();
  expect(remaining.data).toEqual([]);
});

it('never shows the deleted tree in the move trees list, even before the list reloads', async () => {
  // Given a tree opened from the list, so the list is cached with it
  const client = await moveTreeOwner.signedInClient();
  const id = await insertRow(client, 'move_trees', {
    name: 'Pirc',
    side: 'black',
  });
  await moveTreeOwner.signIn();
  const router = await renderPageAt('/move-trees');
  await screen.findByRole('link', { name: /Pirc/ });
  await act(() => router.navigate(`/tree/${id}`));
  await screen.findByRole('heading', { name: 'Pirc' });

  // When it's deleted, and the list's next load goes unanswered
  holdRequests((input) => String(input).includes('/rpc/get_repertoire'));
  pickFromRowMenu('Pirc', 'Delete');
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
  await vi.waitFor(() => expect(moveTreeLayout()).not.toBeInTheDocument());

  // Then the list opens without it
  expect(pathOf(router)).toBe('/move-trees');
  expect(screen.queryByRole('link', { name: /Pirc/ })).not.toBeInTheDocument();
});

it('stays on the page gone to during a slow delete, and removes the tree there', async () => {
  // Given a delete still waiting for its answer
  const client = await moveTreeOwner.signedInClient();
  const id = await insertRow(client, 'move_trees', {
    name: 'Benko',
    side: 'black',
  });
  await moveTreeOwner.signIn();
  const router = await renderPageAt(`/tree/${id}`);
  await screen.findByRole('heading', { name: 'Benko' });
  const release = holdRequests(
    (input, init) => isMoveTreeRequest(input) && init?.method === 'DELETE',
  );
  pickFromRowMenu('Benko', 'Delete');
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

  // When they go to another page listing the tree, then the delete succeeds
  await act(() => router.navigate('/train/choose'));
  await screen.findByRole('checkbox', { name: /Benko/ });
  await act(async () => release());

  // Then the tree leaves the list, and they stay on that page
  await vi.waitFor(() =>
    expect(
      screen.queryByRole('checkbox', { name: /Benko/ }),
    ).not.toBeInTheDocument(),
  );
  expect(pathOf(router)).toBe('/train/choose');
});
