import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { buildRepertoireFolder } from '../../../../../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from '../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { repertoireClient } from '../../../../../../tests-shared/repertoireClient';
import { RepertoireTree } from './RepertoireTree';

describe('RepertoireTree', () => {
  it('matches snapshot', () => {
    const client = repertoireClient({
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
