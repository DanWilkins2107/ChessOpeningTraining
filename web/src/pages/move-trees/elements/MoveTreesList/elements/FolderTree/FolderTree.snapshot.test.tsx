import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { buildMoveTreeFolder } from '../../../../../../shared/MoveTreeFolder/MoveTreeFolder.builder.test';
import { buildMoveTreeSummary } from '../../../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { savedMoveTreesClient } from '../../../../../../tests-shared/savedMoveTreesClient';
import { FolderTree } from './FolderTree';

describe('FolderTree', () => {
  it('matches snapshot', () => {
    const client = savedMoveTreesClient({
      folders: [buildMoveTreeFolder({ id: 'a4f1', name: 'London' })],
      move_trees: [buildMoveTreeSummary({ id: 'c3d4', name: 'Scotch' })],
    });
    const { container } = render(
      <QueryClientProvider client={client}>
        <MemoryRouter>
          <FolderTree>
            <li>Naming row</li>
          </FolderTree>
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
