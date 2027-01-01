import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { buildMoveTreeFolder } from '../../../../shared/MoveTreeFolder/MoveTreeFolder.builder.test';
import { buildMoveTreeSummary } from '../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { CONFIDENCES_QUERY_KEY } from '../../../../shared/confidencesQuery/confidencesQuery.constants';
import { chosenTree, move } from '../../../../tests-shared/moveNode';
import { savedMoveTreesClient } from '../../../../tests-shared/savedMoveTreesClient';
import { MOVE_TREES_WITH_MOVES_QUERY_KEY } from './shared/moveTreesWithMovesQuery/moveTreesWithMovesQuery.constants';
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
    client.setQueryData(
      [MOVE_TREES_WITH_MOVES_QUERY_KEY, 'user'],
      [chosenTree('c3d4', [move('e4')], 'black'), chosenTree('e5f6', [])],
    );
    client.setQueryData([CONFIDENCES_QUERY_KEY, 'user'], []);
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
