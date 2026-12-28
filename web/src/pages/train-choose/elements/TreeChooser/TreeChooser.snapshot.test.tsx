import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { buildMoveTreeFolder } from '../../../../shared/MoveTreeFolder/MoveTreeFolder.builder.test';
import { buildMoveTreeSummary } from '../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { savedMoveTreesClient } from '../../../../tests-shared/savedMoveTreesClient';
import { TreeChooser } from './TreeChooser';

describe('TreeChooser', () => {
  it('matches snapshot', () => {
    const client = savedMoveTreesClient({
      folders: [buildMoveTreeFolder({ id: 'a4f1', name: 'Sicilian' })],
      move_trees: [
        buildMoveTreeSummary({
          id: 'c3d4',
          name: 'Najdorf',
          side: 'black',
          folder_id: 'a4f1',
        }),
        buildMoveTreeSummary({ id: 'e5f6', name: 'London', side: 'white' }),
      ],
    });
    const { container } = render(
      <QueryClientProvider client={client}>
        <MemoryRouter>
          <TreeChooser />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
