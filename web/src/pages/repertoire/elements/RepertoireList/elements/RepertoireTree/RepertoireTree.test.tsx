import { QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { buildRepertoireFolder } from '../../../../../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from '../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { repertoireClient } from '../../../../../../tests-shared/repertoireClient';
import { RepertoireTree } from './RepertoireTree';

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
    const client = repertoireClient({
      folders: [buildRepertoireFolder({ id: 'a4f1' })],
      move_trees: [buildRepertoireMoveTree({ name: 'Scotch', folder_id })],
    });
    render(
      <QueryClientProvider client={client}>
        <MemoryRouter>
          <RepertoireTree>{null}</RepertoireTree>
        </MemoryRouter>
      </QueryClientProvider>,
    );

    // When the move tree is lifted
    const row = screen.getByText('Scotch').closest('[data-tree-row]')!;
    fireEvent.pointerDown(row.querySelector('.drag-handle')!, { button: 0 });

    // Then a row to move it out shows only if no top-level tree can take the drop
    expect(screen.queryAllByText('Move out of folder')).toHaveLength(dropRows);
  },
);
