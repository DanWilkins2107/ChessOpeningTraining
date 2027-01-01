import { authUserQuery } from '../../../../../../shared/authUserQuery/authUserQuery';
import type { SavedMoveTrees } from '../../../../../../shared/SavedMoveTrees/SavedMoveTrees';
import { buildUser } from '../../../../../../tests-shared/buildUser';
import { SAVED_MOVE_TREES_QUERY_KEY } from '../../../../../../shared/useSavedMoveTrees/useSavedMoveTrees.constants';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { buildMoveTreeFolder } from '../../../../../../shared/MoveTreeFolder/MoveTreeFolder.builder.test';
import { buildMoveTreeSummary } from '../../../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { savedMoveTreesClient } from '../../../../../../tests-shared/savedMoveTreesClient';
import { FolderTree } from './FolderTree';

beforeEach(() => {
  // jsdom has no pointer capture.
  HTMLElement.prototype.setPointerCapture = vi.fn();
});

// Never stale, or the signed-in user is refetched and lost mid-test.
function lastingClient(savedMoveTrees: SavedMoveTrees) {
  const client = new QueryClient({
    defaultOptions: { queries: { staleTime: Infinity } },
  });
  client.setQueryData(authUserQuery.queryKey, buildUser({ id: 'user' }));
  client.setQueryData([SAVED_MOVE_TREES_QUERY_KEY, 'user'], savedMoveTrees);
  return client;
}

it.each([
  { place: 'at the top level', folder_id: null, dropRows: 0 },
  { place: 'in a folder', folder_id: 'a4f1', dropRows: 1 },
])(
  'offers $dropRows rows to move out of folders when the only tree is $place',
  ({ folder_id, dropRows }) => {
    // Given a folder, and a move tree
    const client = savedMoveTreesClient({
      folders: [buildMoveTreeFolder({ id: 'a4f1' })],
      move_trees: [buildMoveTreeSummary({ name: 'Scotch', folder_id })],
    });
    render(
      <QueryClientProvider client={client}>
        <MemoryRouter>
          <FolderTree>{null}</FolderTree>
        </MemoryRouter>
      </QueryClientProvider>,
    );

    if (folder_id)
      fireEvent.click(screen.getByRole('button', { name: 'London' }));

    // When the move tree is lifted
    const row = screen.getByText('Scotch').closest('[data-tree-row]')!;
    fireEvent.pointerDown(row.querySelector('.drag-handle')!, { button: 0 });

    // Then a row to move it out shows only if no top-level tree can take the drop
    expect(screen.queryAllByText('Move out of folder')).toHaveLength(dropRows);
  },
);

it('keeps the folder batch and new trees across collapse without treating moves as creations', async () => {
  const folders = [buildMoveTreeFolder({ id: 'folder' })];
  const trees = Array.from({ length: 41 }, (_, i) =>
    buildMoveTreeSummary({
      id: String(i),
      name: 'Line ' + i,
      folder_id: 'folder',
    }),
  );
  const moved = buildMoveTreeSummary({ id: 'existing', name: 'Existing' });
  const client = lastingClient({
    folders,
    move_trees: [...trees, moved],
  });
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <FolderTree>{null}</FolderTree>
      </MemoryRouter>
    </QueryClientProvider>,
  );
  const toggle = screen.getByRole('button', { name: 'London' });
  fireEvent.click(toggle);
  expect(screen.queryByText('Line 20')).toBeNull();
  fireEvent.click(screen.getByText('Show more (20 of 41 shown)'));
  expect(screen.getByText('Line 39')).toBeInTheDocument();
  client.setQueryData([SAVED_MOVE_TREES_QUERY_KEY, 'user'], {
    folders,
    move_trees: [
      ...trees,
      { ...moved, folder_id: 'folder' },
      buildMoveTreeSummary({ folder_id: 'folder', name: 'New line' }),
    ],
  });
  expect(await screen.findByText('New line')).toBeInTheDocument();
  fireEvent.click(toggle);
  await waitFor(() => expect(screen.queryByText('Line 39')).toBeNull());
  fireEvent.click(toggle);
  expect(screen.getByText('Line 39')).toBeInTheDocument();
  expect(screen.getByText('New line')).toBeInTheDocument();
  expect(screen.queryByText('Existing')).toBeNull();
  fireEvent.click(screen.getByText('Show more (41 of 43 shown)'));
  expect(screen.queryByText(/Show more/)).toBeNull();
  expect(screen.getAllByText('New line')).toHaveLength(1);
  expect(screen.getByText('Existing')).toBeInTheDocument();
});

it("keeps a subfolder's batch when it and its parent close and reopen", async () => {
  // Given a subfolder showing its second batch
  const client = lastingClient({
    folders: [
      buildMoveTreeFolder({ id: 'parent', name: 'Parent' }),
      buildMoveTreeFolder({ id: 'sub', name: 'Sub', parent_id: 'parent' }),
    ],
    move_trees: Array.from({ length: 41 }, (_, i) =>
      buildMoveTreeSummary({
        id: String(i),
        name: 'Line ' + i,
        folder_id: 'sub',
      }),
    ),
  });
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <FolderTree>{null}</FolderTree>
      </MemoryRouter>
    </QueryClientProvider>,
  );
  const toggle = (name: string) =>
    fireEvent.click(screen.getByRole('button', { name }));
  toggle('Parent');
  toggle('Sub');
  fireEvent.click(screen.getByText('Show more (20 of 41 shown)'));

  // When the subfolder closes, then its parent, and both reopen
  toggle('Sub');
  await waitFor(() => expect(screen.queryByText('Line 0')).toBeNull());
  toggle('Parent');
  await waitFor(() => expect(screen.queryByText('Sub')).toBeNull());
  toggle('Parent');
  toggle('Sub');

  // Then the second batch still shows
  expect(screen.getByText('Line 39')).toBeInTheDocument();
  expect(screen.getByText('Show more (40 of 41 shown)')).toBeInTheDocument();
});

it('focuses the first new tree after each Show more', () => {
  // Given two more batches to show, the last of which removes the button
  const client = savedMoveTreesClient({
    folders: [],
    move_trees: Array.from({ length: 41 }, (_, i) =>
      buildMoveTreeSummary({ id: String(i), name: 'Line ' + i }),
    ),
  });
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <FolderTree>{null}</FolderTree>
      </MemoryRouter>
    </QueryClientProvider>,
  );

  // When each is shown, then its first tree has focus
  fireEvent.click(screen.getByText('Show more (20 of 41 shown)'));
  expect(screen.getByText('Line 20').closest('a')).toHaveFocus();
  fireEvent.click(screen.getByText('Show more (40 of 41 shown)'));
  expect(screen.queryByText(/Show more/)).toBeNull();
  expect(screen.getByText('Line 40').closest('a')).toHaveFocus();
});

it('shows no button when only new trees are past the batch', async () => {
  // Given a full first batch
  const move_trees = Array.from({ length: 20 }, (_, i) =>
    buildMoveTreeSummary({ id: String(i), name: 'Line ' + i }),
  );
  const client = lastingClient({ folders: [], move_trees });
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <FolderTree>{null}</FolderTree>
      </MemoryRouter>
    </QueryClientProvider>,
  );

  // When a tree is created
  client.setQueryData([SAVED_MOVE_TREES_QUERY_KEY, 'user'], {
    folders: [],
    move_trees: [...move_trees, buildMoveTreeSummary({ name: 'New line' })],
  });

  // Then it shows, with nothing left to reveal
  expect(await screen.findByText('New line')).toBeInTheDocument();
  expect(screen.queryByText(/Show more/)).toBeNull();
});

it('resets the moved subtree and leaves its destination open', async () => {
  const london = buildMoveTreeFolder({ id: 'l', name: 'London' });
  const child = buildMoveTreeFolder({ id: 'c', name: 'Lines', parent_id: 'l' });
  const other = buildMoveTreeFolder({ id: 'o', name: 'Other' });
  const client = lastingClient({
    folders: [london, child, other],
    move_trees: [],
  });
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <FolderTree>{null}</FolderTree>
      </MemoryRouter>
    </QueryClientProvider>,
  );
  const toggle = (name: string) => screen.getByRole('button', { name });
  for (const name of ['London', 'Lines', 'Other'])
    fireEvent.click(toggle(name));
  client.setQueryData([SAVED_MOVE_TREES_QUERY_KEY, 'user'], {
    folders: [{ ...london, parent_id: 'o' }, child, other],
    move_trees: [],
  });
  await waitFor(() =>
    expect(toggle('London')).toHaveAttribute('aria-expanded', 'false'),
  );
  expect(toggle('Other')).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(toggle('London'));
  expect(toggle('Lines')).toHaveAttribute('aria-expanded', 'false');
});
