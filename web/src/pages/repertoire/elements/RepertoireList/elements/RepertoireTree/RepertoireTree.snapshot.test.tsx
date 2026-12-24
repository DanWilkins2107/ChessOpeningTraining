import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { authUserQuery } from '../../../../../../shared/authUserQuery/authUserQuery';
import { createQueryClient } from '../../../../../../elements/createQueryClient/createQueryClient';
import { buildUser } from '../../../../../../tests-shared/buildUser';
import { buildRepertoireFolder } from '../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from '../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { REPERTOIRE_QUERY_KEY } from '../../shared/useRepertoire/useRepertoire.constants';
import { RepertoireTree } from './RepertoireTree';

describe('RepertoireTree', () => {
  it('matches snapshot', () => {
    const client = createQueryClient();
    client.setQueryData(authUserQuery.queryKey, buildUser({ id: 'user' }));
    client.setQueryData([REPERTOIRE_QUERY_KEY, 'user'], {
      folders: [buildRepertoireFolder({ id: 'a4f1', name: 'London' })],
      move_trees: [buildRepertoireMoveTree({ id: 'c3d4', name: 'Scotch' })],
    });
    const { container } = render(
      <QueryClientProvider client={client}>
        <MemoryRouter>
          <RepertoireTree>
            <li>Naming row</li>
          </RepertoireTree>
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
