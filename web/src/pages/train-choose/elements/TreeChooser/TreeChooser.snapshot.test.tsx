import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { buildRepertoireFolder } from '../../../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from '../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { repertoireClient } from '../../../../tests-shared/repertoireClient';
import { TreeChooser } from './TreeChooser';

describe('TreeChooser', () => {
  it('matches snapshot', () => {
    const client = repertoireClient({
      folders: [buildRepertoireFolder({ id: 'a4f1', name: 'Sicilian' })],
      move_trees: [
        buildRepertoireMoveTree({
          id: 'c3d4',
          name: 'Najdorf',
          side: 'black',
          folder_id: 'a4f1',
        }),
        buildRepertoireMoveTree({ id: 'e5f6', name: 'London', side: 'white' }),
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
