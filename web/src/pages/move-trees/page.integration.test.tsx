import {
  act,
  cleanup,
  fireEvent,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { supabase } from '../../supabase';
import { submitMoveTreeRename } from '../../tests-shared/submitMoveTreeRename';
import { renderSettledAt } from '../../tests-shared/renderAt';
import { localDay } from '../../shared/localDay/localDay';
import {
  adminClient,
  createTestUser,
  registerTestUser,
} from '../../tests-shared/testUser';
import { failRequestsTo } from '../../tests-shared/failRequestsTo';
import { insertRow } from '../../tests-shared/insertRow';
import { newestMoveTree } from '../../tests-shared/newestMoveTree';
import { pickFromRowMenu } from './tests-shared/pickFromRowMenu';

const pageUser = registerTestUser();

afterEach(() => {
  vi.restoreAllMocks();
});

const isSavedMoveTreesRequest = (input: RequestInfo | URL) =>
  String(input).includes('/rest/v1/rpc/get_repertoire');

const loadingMoveTrees = () =>
  screen.queryByRole('status', { name: 'Loading move trees' });

const emptyHeading = () =>
  screen.findByRole('heading', { name: 'Nothing here yet' });

const listedRows = async () =>
  (await screen.findAllByRole('listitem')).map(
    (row) => row.firstElementChild?.textContent,
  );

type Client = Awaited<ReturnType<typeof pageUser.signedInClient>>;

const rowNamed = (name: string) => {
  const row = screen.getByText(name).closest<HTMLElement>('[data-tree-row]');
  if (row === null) throw new Error(`${name} is not in a row`);
  return row;
};

async function dragRow(name: string, onto: string) {
  const handle = rowNamed(name).querySelector('.drag-handle');
  if (handle === null) throw new Error(`${name} has no drag handle`);
  // jsdom has no layout, pointer capture, media queries or Web Animations.
  // Rows measure 0 tall at 0 down, so a pointer at -1 is over an upper half.
  HTMLElement.prototype.setPointerCapture = vi.fn();
  Element.prototype.animate = () =>
    // as-reason: the drag only awaits finished.
    ({ finished: Promise.resolve() }) as unknown as Animation;
  // as-reason: the slide only reads matches.
  window.matchMedia = () => ({ matches: true }) as MediaQueryList;
  fireEvent.pointerDown(handle, { button: 0 });
  // The other row may only show up once the drag starts.
  const target = rowNamed(onto);
  document.elementFromPoint = () => target;
  fireEvent.pointerMove(handle, { clientY: -1 });
  await act(async () => {
    fireEvent.pointerUp(handle);
  });
}

async function seedMoveTrees(client: Client) {
  await insertRow(client, 'folders', { name: 'Caro-Kann' });
  const london = await insertRow(client, 'folders', { name: 'London' });
  await insertRow(client, 'move_trees', { name: 'Scotch', side: 'white' });
  await insertRow(client, 'move_trees', { name: 'Sicilian', side: 'black' });
  await insertRow(client, 'folders', { name: 'Nested', parent_id: london });
  await insertRow(client, 'move_trees', {
    name: 'Filed',
    side: 'white',
    folder_id: london,
  });
}

function dayFromToday(offset: number) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return localDay(date);
}

async function seedTrainingDays(
  ownerId: string,
  days: { day: string; moves_trained: number }[],
) {
  // Training days are written only by the server.
  const { error } = await adminClient
    .from('training_days')
    .insert(days.map((day) => ({ owner_id: ownerId, ...day })));
  if (error) throw error;
}

async function submitFolderNamed(name: string) {
  fireEvent.change(await screen.findByLabelText('Folder name'), {
    target: { value: name },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Create' }));
}

async function submitMoveTreeNamed(name: string) {
  fireEvent.change(await screen.findByLabelText('Move tree name'), {
    target: { value: name },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Create' }));
}

it('creates a first move tree from the empty state and lists it', async () => {
  // Given a signed-in user with nothing yet
  const starting = await createTestUser();
  await starting.signIn();
  await renderSettledAt('/move-trees');

  // When they create a move tree from the empty state
  fireEvent.click(
    await screen.findByRole('button', { name: 'Create move tree' }),
  );
  await submitMoveTreeNamed('Najdorf');

  // Then the naming row closes, the move tree is listed and saved outside any
  // folder, and focus is on New move tree
  await waitFor(() =>
    expect(screen.queryByLabelText('Move tree name')).not.toBeInTheDocument(),
  );
  expect(await listedRows()).toEqual(['Najdorf']);
  expect(screen.getByRole('button', { name: 'New move tree' })).toHaveFocus();
  expect(await newestMoveTree()).toEqual({
    folder_id: null,
    name: 'Najdorf',
    side: 'white',
  });
});

it('creates a move tree with New move tree, after the existing ones', async () => {
  // Given a signed-in user who already has a folder and a move tree
  const creating = await createTestUser();
  const client = await creating.signedInClient();
  await insertRow(client, 'folders', { name: 'Slav' });
  await insertRow(client, 'move_trees', { name: 'Scotch', side: 'white' });
  await creating.signIn();
  await renderSettledAt('/move-trees');

  // When they open New move tree and name one
  fireEvent.click(await screen.findByRole('button', { name: 'New move tree' }));
  await submitMoveTreeNamed('Dutch');

  // Then it is listed last, and focus is back on New move tree
  expect(await screen.findByText('Dutch')).toBeInTheDocument();
  expect(await listedRows()).toEqual(['Slav', 'Scotch', 'Dutch']);
  await waitFor(() =>
    expect(screen.getByRole('button', { name: 'New move tree' })).toHaveFocus(),
  );
});

it('lists a move tree still being saved when New folder is opened', async () => {
  // Given a user with a folder who has just submitted a move tree
  const switching = await createTestUser();
  const client = await switching.signedInClient();
  await insertRow(client, 'folders', { name: 'Slav' });
  await switching.signIn();
  await renderSettledAt('/move-trees');
  fireEvent.click(await screen.findByRole('button', { name: 'New move tree' }));
  await submitMoveTreeNamed('Dutch');

  // When they open New folder before it has saved
  fireEvent.click(screen.getByRole('button', { name: 'New folder' }));

  // Then the move tree is still listed, and the folder row stays open and
  // focused
  expect(await screen.findByText('Dutch')).toBeInTheDocument();
  expect(screen.getByLabelText('Folder name')).toHaveFocus();
});

it('creates a first folder from the empty state and lists it', async () => {
  // Given a signed-in user with nothing yet
  await pageUser.signIn();
  await renderSettledAt('/move-trees');

  // When they create a folder from the empty state
  fireEvent.click(await screen.findByRole('button', { name: 'Create folder' }));
  expect(await screen.findByLabelText('Folder name')).toHaveFocus();
  await submitFolderNamed('Najdorf');

  // Then the naming row closes, the folder is listed without the empty state
  // coming back in between, and it is saved
  let emptyStateReturned = false;
  await waitFor(() => {
    if (screen.queryByText('Nothing here yet')) emptyStateReturned = true;
    expect(screen.queryByLabelText('Folder name')).not.toBeInTheDocument();
  });
  expect(emptyStateReturned).toBe(false);
  expect(await listedRows()).toEqual(['Najdorf']);
  expect(screen.getByRole('button', { name: 'New folder' })).toHaveFocus();
  const { data } = await supabase.from('folders').select('name');
  expect(data).toEqual([{ name: 'Najdorf' }]);
});

it('creates a folder with New folder, after the existing ones', async () => {
  // Given a signed-in user who already has a folder
  const creating = await createTestUser();
  const client = await creating.signedInClient();
  await insertRow(client, 'folders', { name: 'Slav' });
  await creating.signIn();
  await renderSettledAt('/move-trees');

  // When they open New folder and name one
  fireEvent.click(await screen.findByRole('button', { name: 'New folder' }));
  await submitFolderNamed('Dutch');

  // Then the new folder is listed after the existing one, and focus is back
  // on New folder
  expect(await screen.findByText('Dutch')).toBeInTheDocument();
  expect(await listedRows()).toEqual(['Slav', 'Dutch']);
  await waitFor(() =>
    expect(screen.getByRole('button', { name: 'New folder' })).toHaveFocus(),
  );
});

it('lists a move tree that saves after its row was swapped for the folder one', async () => {
  // Given a user who has just submitted a new move tree
  const swapping = await createTestUser();
  const client = await swapping.signedInClient();
  await insertRow(client, 'folders', { name: 'Slav' });
  await swapping.signIn();
  await renderSettledAt('/move-trees');
  fireEvent.click(
    await screen.findByRole('button', { name: 'New move tree in Slav' }),
  );
  await submitMoveTreeNamed('Dutch');

  // When they press the folder's New folder before it saves
  fireEvent.click(screen.getByRole('button', { name: 'New folder in Slav' }));

  // Then the move tree is still listed, and the folder row stays open
  expect(
    await screen.findByRole('link', { name: /Dutch/ }),
  ).toBeInTheDocument();
  expect(screen.getByLabelText('Folder name')).toHaveFocus();
});

it('leaves focus on a name being typed in one folder when a save in another finishes', async () => {
  // Given a user who has just submitted a new move tree in one folder
  const moving = await createTestUser();
  const client = await moving.signedInClient();
  await insertRow(client, 'folders', { name: 'Slav' });
  await insertRow(client, 'folders', { name: 'Benoni' });
  await moving.signIn();
  await renderSettledAt('/move-trees');
  const newTree = await screen.findByRole('button', {
    name: 'New move tree in Slav',
  });
  fireEvent.click(newTree);
  await submitMoveTreeNamed('Exchange');

  // When they start naming a folder in the other before it saves
  fireEvent.click(screen.getByRole('button', { name: 'New folder in Benoni' }));

  // Then the first folder's row closes without taking focus
  await waitFor(() =>
    expect(newTree).toHaveAttribute('aria-expanded', 'false'),
  );
  expect(screen.getByRole('link', { name: /Exchange/ })).toBeInTheDocument();
  expect(screen.getByLabelText('Folder name')).toHaveFocus();
});

it('closes the naming row on Escape, back to the empty state', async () => {
  // Given a user with nothing yet, naming a first folder
  const escaping = await createTestUser();
  await escaping.signIn();
  await renderSettledAt('/move-trees');
  fireEvent.click(await screen.findByRole('button', { name: 'Create folder' }));

  // When they press Escape in the name field
  fireEvent.keyDown(await screen.findByLabelText('Folder name'), {
    key: 'Escape',
  });

  // Then the empty state is back, with focus on Create folder, and nothing
  // was saved
  expect(await emptyHeading()).toBeInTheDocument();
  expect(screen.queryByLabelText('Folder name')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Create folder' })).toHaveFocus();
  const { data } = await supabase.from('folders').select('name');
  expect(data).toEqual([]);
});

it('closes the naming row on Escape, back to New folder', async () => {
  // Given a user with a folder and the naming row open
  const escaping = await createTestUser();
  const client = await escaping.signedInClient();
  await insertRow(client, 'folders', { name: 'Slav' });
  await escaping.signIn();
  await renderSettledAt('/move-trees');
  const newFolder = await screen.findByRole('button', { name: 'New folder' });
  fireEvent.click(newFolder);

  // When they press Escape in the name field
  fireEvent.keyDown(screen.getByLabelText('Folder name'), { key: 'Escape' });

  // Then the naming row is gone and focus is on New folder
  expect(screen.queryByLabelText('Folder name')).not.toBeInTheDocument();
  expect(newFolder).toHaveAttribute('aria-expanded', 'false');
  expect(newFolder).toHaveFocus();
});

it('closes the naming row when New folder is pressed again', async () => {
  // Given a user with a folder and the naming row open
  const closing = await createTestUser();
  const client = await closing.signedInClient();
  await insertRow(client, 'folders', { name: 'Slav' });
  await closing.signIn();
  await renderSettledAt('/move-trees');
  const newFolder = await screen.findByRole('button', { name: 'New folder' });
  fireEvent.click(newFolder);
  expect(newFolder).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByLabelText('Folder name')).toBeInTheDocument();

  // When they press New folder again
  fireEvent.click(newFolder);

  // Then the naming row is gone
  expect(screen.queryByLabelText('Folder name')).not.toBeInTheDocument();
  expect(newFolder).toHaveAttribute('aria-expanded', 'false');
});

it('says so when the user has no folders or move trees', async () => {
  // Given a user with nothing yet
  const empty = await createTestUser();
  await empty.signIn();

  // When the page renders
  await renderSettledAt('/move-trees');

  // Then it shows the empty state once loaded, without the New folder button
  expect(await emptyHeading()).toBeInTheDocument();
  expect(
    screen.queryByRole('button', { name: 'New folder' }),
  ).not.toBeInTheDocument();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

it('lists top-level folders, then top-level move trees with a pawn for their side, in the order they were added', async () => {
  // Given a user with two top-level folders and move trees, and one of each inside a folder
  const listing = await createTestUser();
  const client = await listing.signedInClient();
  await seedMoveTrees(client);
  await listing.signIn();

  // When the page renders
  await renderSettledAt('/move-trees');

  // Then folders come first, then move trees, each in the order they were added
  expect(await listedRows()).toEqual([
    'Caro-Kann',
    'London',
    'Scotch',
    'Sicilian',
  ]);
  expect(
    screen.getAllByRole('img').map((pawn) => pawn.getAttribute('alt')),
  ).toEqual(['white pawn', 'black pawn']);
  expect(
    screen.queryByRole('heading', { name: 'Nothing here yet' }),
  ).not.toBeInTheDocument();
  expect(loadingMoveTrees()).not.toBeInTheDocument();
});

it('expands a folder in place to show its move trees', async () => {
  // Given a user with a move tree filed in their London folder
  const expanding = await createTestUser();
  const client = await expanding.signedInClient();
  await seedMoveTrees(client);
  await expanding.signIn();
  await renderSettledAt('/move-trees');

  // When they click the London folder
  const london = await screen.findByRole('button', { name: 'London' });
  fireEvent.click(london);

  // Then its move tree is listed inside the London folder
  const londonTrees = document.getElementById(
    london.getAttribute('aria-controls') ?? '',
  );
  if (londonTrees === null) throw new Error('London controls no list');
  expect(
    within(londonTrees).getByRole('link', { name: /Filed/ }),
  ).toBeInTheDocument();
});

it('renames a folder from its menu', async () => {
  // Given a user with two folders
  const renaming = await createTestUser();
  const client = await renaming.signedInClient();
  await insertRow(client, 'folders', { name: 'Slav' });
  await insertRow(client, 'folders', { name: 'Benoni' });
  await renaming.signIn();
  await renderSettledAt('/move-trees');

  // When they rename one
  await screen.findByRole('button', { name: 'Slav' });
  pickFromRowMenu('Slav', 'Rename');
  fireEvent.change(screen.getByLabelText('Folder name'), {
    target: { value: '  Semi-Slav ' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Save' }));

  // Then only that one is renamed, in the list and in the database
  expect(
    await screen.findByRole('button', { name: 'Semi-Slav' }),
  ).toBeInTheDocument();
  expect(await listedRows()).toEqual(['Semi-Slav', 'Benoni']);
  const { data } = await supabase
    .from('folders')
    .select('name')
    .order('position');
  expect(data).toEqual([{ name: 'Semi-Slav' }, { name: 'Benoni' }]);
});

it('deletes a folder and everything inside it from its menu', async () => {
  // Given a user whose London folder holds a subfolder and a move tree
  const deleting = await createTestUser();
  const client = await deleting.signedInClient();
  await seedMoveTrees(client);
  await deleting.signIn();
  await renderSettledAt('/move-trees');

  // When they delete London and confirm
  await screen.findByRole('button', { name: 'London' });
  pickFromRowMenu('London', 'Delete');
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

  // Then it goes, along with its contents, the rest stays, and focus is on
  // the heading
  await waitFor(async () =>
    expect(await listedRows()).toEqual(['Caro-Kann', 'Scotch', 'Sicilian']),
  );
  expect(screen.getByRole('heading', { name: 'Move trees' })).toHaveFocus();
  const { data: folders } = await supabase.from('folders').select('name');
  expect(folders).toEqual([{ name: 'Caro-Kann' }]);
  const { data: moveTrees } = await supabase
    .from('move_trees')
    .select('name')
    .order('position');
  expect(moveTrees).toEqual([{ name: 'Scotch' }, { name: 'Sicilian' }]);
});

it('deletes a move tree from its menu', async () => {
  // Given a user with two top-level move trees, among others
  const deleting = await createTestUser();
  const client = await deleting.signedInClient();
  await seedMoveTrees(client);
  await deleting.signIn();
  await renderSettledAt('/move-trees');

  // When they delete Scotch and confirm
  await screen.findByRole('link', { name: /Scotch/ });
  pickFromRowMenu('Scotch', 'Delete');
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

  // Then only that one goes, and focus is on the heading
  await waitFor(async () =>
    expect(await listedRows()).toEqual(['Caro-Kann', 'London', 'Sicilian']),
  );
  expect(screen.getByRole('heading', { name: 'Move trees' })).toHaveFocus();
  const { data } = await supabase.from('move_trees').select('name');
  expect(data?.map(({ name }) => name).sort()).toEqual(['Filed', 'Sicilian']);
});

it('creates a subfolder inside a folder, then a move tree inside that', async () => {
  // Given a user with a London folder
  const nesting = await createTestUser();
  const client = await nesting.signedInClient();
  const londonId = await insertRow(client, 'folders', { name: 'London' });
  await nesting.signIn();
  await renderSettledAt('/move-trees');
  const newSubfolder = await screen.findByRole('button', {
    name: 'New folder in London',
  });

  // When they create a subfolder in it
  fireEvent.click(newSubfolder);
  await submitFolderNamed('Sidelines');

  // Then it is listed and filed inside London, with focus back on the button
  const newTree = await screen.findByRole('button', {
    name: 'New move tree in Sidelines',
  });
  await waitFor(() => expect(newSubfolder).toHaveFocus());
  const { data: subfolder } = await supabase
    .from('folders')
    .select('id, parent_id')
    .eq('name', 'Sidelines')
    .single();
  expect(subfolder?.parent_id).toBe(londonId);

  // When they create a move tree in the subfolder
  fireEvent.click(newTree);
  await submitMoveTreeNamed('Jobava');

  // Then it is listed and filed there
  expect(
    await screen.findByRole('link', { name: /Jobava/ }),
  ).toBeInTheDocument();
  expect((await newestMoveTree())?.folder_id).toBe(subfolder?.id);
});

it('lists move trees when there are no folders', async () => {
  // Given a user with a top-level move tree and no folders
  const treesOnly = await createTestUser();
  const client = await treesOnly.signedInClient();
  await insertRow(client, 'move_trees', { name: 'Scotch', side: 'white' });
  await treesOnly.signIn();

  // When the page renders
  await renderSettledAt('/move-trees');

  // Then the move tree is listed, with New folder and no empty state
  expect(await listedRows()).toEqual(['Scotch']);
  expect(
    screen.getByRole('button', { name: 'New folder' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('Nothing here yet')).not.toBeInTheDocument();
});

it('leaves focus alone when the page loads', async () => {
  // Given a user with a folder
  const loading = await createTestUser();
  const client = await loading.signedInClient();
  await insertRow(client, 'folders', { name: 'Slav' });
  await loading.signIn();

  // When the page renders
  await renderSettledAt('/move-trees');

  // Then New folder doesn't take focus
  expect(
    await screen.findByRole('button', { name: 'New folder' }),
  ).not.toHaveFocus();
});

it("shows loading, not the previous user's move trees, when the user changes", async () => {
  // Given one user's empty move trees page, and move tree requests left
  // unanswered
  const first = await createTestUser();
  const second = await createTestUser();
  await first.signIn();
  await renderSettledAt('/move-trees');
  await emptyHeading();
  const realFetch = window.fetch;
  // mock-reason: the local server answers too fast to see the loading state
  // in between. Other requests are sent for real.
  vi.spyOn(window, 'fetch').mockImplementation((input, init) =>
    isSavedMoveTreesRequest(input)
      ? new Promise(() => {})
      : realFetch(input, init),
  );

  // When a different user signs in
  await act(() => second.signIn());

  // Then it shows loading in place of the first user's move trees
  // (Suspense keeps the old content mounted, just hidden.)
  await waitFor(() => expect(loadingMoveTrees()).toBeInTheDocument());
  expect(screen.getByText('Nothing here yet')).not.toBeVisible();
});

it('shows a generic message when the move trees fail to load', async () => {
  // Given a user whose move trees request fails
  const failing = await createTestUser();
  await failing.signIn();
  failRequestsTo('/rest/v1/rpc/get_repertoire');

  // When they open the move trees page
  await renderSettledAt('/move-trees');

  // Then they see a generic message, not the server's
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't load your move trees",
  );
  expect(screen.queryByText(/Server down/)).not.toBeInTheDocument();
});

it("shows today's daily test above the move trees", async () => {
  // Given a signed-in user who has not started today's test
  await pageUser.signIn();

  // When they open the move trees page
  await renderSettledAt('/move-trees');

  // Then the daily test card offers to start it, ahead of the move trees
  expect(await screen.findByText('Not started')).toBeInTheDocument();
  const card = screen.getByRole('heading', { name: 'Daily test' });
  expect(screen.getByRole('link', { name: 'Start test' })).toBeInTheDocument();
  const moveTreesHeading = screen.getByRole('heading', { name: 'Move trees' });
  expect(card.compareDocumentPosition(moveTreesHeading)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  );
});

it("shows a generic message when today's test fails to load, and the move trees still load", async () => {
  // Given a user whose daily test request fails
  const failing = await createTestUser();
  await failing.signIn();
  failRequestsTo('/rest/v1/daily_tests');

  // When they open the move trees page
  await renderSettledAt('/move-trees');

  // Then the card stays, with a generic message in place of its progress,
  // not the server's, and the move trees still show
  const alert = await screen.findByRole('alert');
  expect(alert).toHaveTextContent("Couldn't load today's test");
  expect(screen.getByRole('region', { name: 'Daily test' })).toContainElement(
    alert,
  );
  expect(screen.queryByText(/Server down/)).not.toBeInTheDocument();
  expect(await emptyHeading()).toBeInTheDocument();
});

it('shows a train card for a user who has never trained', async () => {
  // Given a signed-in user with no training days
  await pageUser.signIn();

  // When they open the move trees page
  await renderSettledAt('/move-trees');

  // Then the train card invites them to start
  expect(
    await screen.findByText('Get started by training your moves'),
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Start training' })).toHaveAttribute(
    'href',
    '/train',
  );
});

it("counts today's moves on the train card", async () => {
  // Given a user who trained yesterday and 12 moves today
  const trained = await createTestUser();
  await seedTrainingDays(trained.user.id, [
    { day: dayFromToday(-1), moves_trained: 30 },
    { day: dayFromToday(0), moves_trained: 12 },
  ]);
  await trained.signIn();

  // When they open the move trees page
  await renderSettledAt('/move-trees');

  // Then the card shows today's moves only, not when they last trained
  expect(await screen.findByText('12 moves trained today')).toBeInTheDocument();
  expect(screen.queryByText(/Last trained/)).not.toBeInTheDocument();
});

it('counts the days since the last training day, ignoring a day ahead of local time', async () => {
  // Given a user who last trained 3 days ago here, plus a day already
  // tomorrow here, recorded from a timezone ahead
  const lapsed = await createTestUser();
  await seedTrainingDays(lapsed.user.id, [
    { day: dayFromToday(-3), moves_trained: 8 },
    { day: dayFromToday(1), moves_trained: 5 },
  ]);
  await lapsed.signIn();

  // When they open the move trees page
  await renderSettledAt('/move-trees');

  // Then the card counts from 3 days ago, with no count of today's moves
  expect(
    await screen.findByText('Last trained 3 days ago'),
  ).toBeInTheDocument();
  expect(screen.queryByText(/trained today/)).not.toBeInTheDocument();
});

it('shows a generic message on the train card when training progress fails to load', async () => {
  // Given a user whose training progress request fails
  const failing = await createTestUser();
  await failing.signIn();
  failRequestsTo('/rest/v1/training_days');

  // When they open the move trees page
  await renderSettledAt('/move-trees');

  // Then the card stays, with a generic message in place of its progress,
  // and the move trees still load
  const alert = await screen.findByRole('alert');
  expect(alert).toHaveTextContent("Couldn't load your training progress");
  expect(screen.getByRole('region', { name: 'Train' })).toContainElement(alert);
  expect(await emptyHeading()).toBeInTheDocument();
  expect(screen.queryByText(/Server down/)).not.toBeInTheDocument();
});

it('shows the train and daily test cards together, once both have loaded', async () => {
  // Given a user whose training progress is held back until today's test
  // has been answered
  const waiting = await createTestUser();
  await waiting.signIn();
  const realFetch = window.fetch;
  let releaseTraining = () => {};
  const trainingHeld = new Promise<void>((resolve) => {
    releaseTraining = resolve;
  });
  let markTestAnswered = () => {};
  const testAnswered = new Promise<void>((resolve) => {
    markTestAnswered = resolve;
  });
  // mock-reason: the local server answers too fast to hold one card back.
  // Other requests are sent for real.
  vi.spyOn(window, 'fetch').mockImplementation(async (input, init) => {
    const url = String(input);
    if (url.includes('/rest/v1/training_days')) await trainingHeld;
    const response = await realFetch(input, init);
    if (url.includes('/rest/v1/daily_tests')) markTestAnswered();
    return response;
  });

  // When they open the move trees page and today's test arrives first
  await renderSettledAt('/move-trees');
  await act(() => testAnswered);
  await emptyHeading();

  // Then both cards are still loading until training progress arrives too
  expect(
    screen.getByRole('status', { name: 'Loading Train' }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('status', { name: 'Loading Daily test' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('Not started')).not.toBeInTheDocument();
  act(() => releaseTraining());
  expect(await screen.findByText('Not started')).toBeInTheDocument();
  expect(
    screen.getByText('Get started by training your moves'),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole('status', { name: /^Loading/ }),
  ).not.toBeInTheDocument();
});

it('keeps a dragged order when the move trees are opened again', async () => {
  // Given a user with Scotch then Sicilian at the top level
  const dragging = await createTestUser();
  await seedMoveTrees(await dragging.signedInClient());
  await dragging.signIn();
  await renderSettledAt('/move-trees');
  await screen.findByText('Sicilian');

  // When they drag Sicilian above Scotch
  await dragRow('Sicilian', 'Scotch');

  // Then it is listed above at once, and still is on opening the page again
  const reordered = ['Caro-Kann', 'London', 'Sicilian', 'Scotch'];
  await waitFor(async () => expect(await listedRows()).toEqual(reordered));
  await waitFor(async () => {
    const { data } = await supabase
      .from('move_trees')
      .select('name')
      .is('folder_id', null)
      .order('position');
    expect(data).toEqual([{ name: 'Sicilian' }, { name: 'Scotch' }]);
  });
  cleanup();
  await renderSettledAt('/move-trees');
  await screen.findByText('Sicilian');
  expect(await listedRows()).toEqual(reordered);
});

it('drags a move tree out of its folder when the top level has none', async () => {
  // Given a user whose only move tree is in their London folder, opened
  const filing = await createTestUser();
  const client = await filing.signedInClient();
  const london = await insertRow(client, 'folders', { name: 'London' });
  await insertRow(client, 'move_trees', {
    name: 'Filed',
    side: 'white',
    folder_id: london,
  });
  await filing.signIn();
  await renderSettledAt('/move-trees');
  fireEvent.click(await screen.findByRole('button', { name: 'London' }));

  // When they drag it onto the row for moving it out
  await dragRow('Filed', 'Move out of folder');

  // Then London is empty, and the move tree is saved at the top level
  expect(await screen.findByText('Empty folder')).toBeInTheDocument();
  expect(screen.queryByText('Move out of folder')).not.toBeInTheDocument();
  await waitFor(async () => {
    const { data } = await supabase.from('move_trees').select('folder_id');
    expect(data).toEqual([{ folder_id: null }]);
  });
});

it('puts a dragged row back and says so when the move fails to save', async () => {
  // Given a user whose moves fail to save
  const failing = await createTestUser();
  await seedMoveTrees(await failing.signedInClient());
  await failing.signIn();
  await renderSettledAt('/move-trees');
  await screen.findByText('Sicilian');
  failRequestsTo('/rest/v1/rpc/move_move_tree');

  // When they drag Sicilian above Scotch
  await dragRow('Sicilian', 'Scotch');

  // Then a message says it wasn't saved, and Scotch is above again
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't save the new order, try again",
  );
  expect(await listedRows()).toEqual([
    'Caro-Kann',
    'London',
    'Scotch',
    'Sicilian',
  ]);
});

it('shows the new name once a move tree is renamed', async () => {
  // Given a signed-in user with a move tree
  const renamingUser = await createTestUser();
  await insertRow(await renamingUser.signedInClient(), 'move_trees', {
    name: 'Slav',
    side: 'black',
  });
  await renamingUser.signIn();
  await renderSettledAt('/move-trees');

  // When they rename it from its row's menu
  await screen.findByRole('link', { name: /Slav/ });
  pickFromRowMenu('Slav', 'Rename');
  submitMoveTreeRename('Semi-Slav');

  // Then the row changes
  expect(
    await screen.findByRole('link', { name: /Semi-Slav/ }),
  ).toBeInTheDocument();
});
