import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { buildMoveTreeFolder } from '../../../../shared/MoveTreeFolder/MoveTreeFolder.builder.test';
import { buildMoveTreeSummary } from '../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { savedMoveTreesClient } from '../../../../tests-shared/savedMoveTreesClient';
import { MoveTreesList } from './MoveTreesList';

describe('MoveTreesList', () => {
  it('matches snapshot', () => {
    const client = savedMoveTreesClient({
      folders: [
        buildMoveTreeFolder({ id: 'a4f1', name: 'London' }),
        buildMoveTreeFolder({
          id: 'b2c3',
          name: 'Nested',
          parent_id: 'a4f1',
        }),
      ],
      move_trees: [
        buildMoveTreeSummary({ id: 'c3d4', name: 'Scotch', side: 'white' }),
        buildMoveTreeSummary({
          id: 'e5f6',
          name: 'Sicilian',
          side: 'black',
        }),
        buildMoveTreeSummary({
          id: 'f7a8',
          name: 'Filed',
          side: 'white',
          folder_id: 'a4f1',
        }),
      ],
    });
    const { container } = render(
      <QueryClientProvider client={client}>
        <MemoryRouter>
          <MoveTreesList />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
