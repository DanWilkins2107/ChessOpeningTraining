import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { authUserQuery } from '../../../../shared/authUserQuery/authUserQuery';
import { createQueryClient } from '../../../../elements/createQueryClient/createQueryClient';
import { buildRepertoireFolder } from './shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from './shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { buildUser } from '../../../../tests-shared/buildUser';
import { REPERTOIRE_QUERY_KEY } from './elements/useRepertoire/useRepertoire.constants';
import { RepertoireList } from './RepertoireList';

describe('RepertoireList', () => {
  it('matches snapshot', () => {
    const client = createQueryClient();
    client.setQueryData(authUserQuery.queryKey, buildUser({ id: 'user' }));
    client.setQueryData([REPERTOIRE_QUERY_KEY, 'user'], {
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
