import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { buildRepertoireFolder } from '../../../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from '../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { repertoireClient } from '../../../../tests-shared/repertoireClient';
import { RepertoireList } from './RepertoireList';

describe('RepertoireList', () => {
  it('matches snapshot', () => {
    const client = repertoireClient({
      folders: [
        buildRepertoireFolder({ id: 'a4f1', name: 'London' }),
        buildRepertoireFolder({
          id: 'b2c3',
          name: 'Nested',
          parent_id: 'a4f1',
        }),
      ],
      move_trees: [
        buildRepertoireMoveTree({ id: 'c3d4', name: 'Scotch', side: 'white' }),
        buildRepertoireMoveTree({
          id: 'e5f6',
          name: 'Sicilian',
          side: 'black',
        }),
        buildRepertoireMoveTree({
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
          <RepertoireList />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
