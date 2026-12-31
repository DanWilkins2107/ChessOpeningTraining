import { authUserQuery } from '../../../../../../shared/authUserQuery/authUserQuery';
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
  const client = new QueryClient({
    defaultOptions: { queries: { staleTime: Infinity } },
  });
  client.setQueryData(authUserQuery.queryKey, buildUser({ id: 'user' }));
  client.setQueryData([SAVED_MOVE_TREES_QUERY_KEY, 'user'], {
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
