import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { buildRepertoireMoveTree } from '../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { FolderChildren } from './FolderChildren';

describe('FolderChildren', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <FolderChildren
        id="kids"
        folderId="a4f1"
        moveTrees={[
          buildRepertoireMoveTree({
            id: 'e5f6',
            name: 'Jobava',
            folder_id: 'a4f1',
          }),
        ]}
      />,
      { wrapper: MemoryRouter },
    );
    expect(container).toMatchSnapshot();
  });
});
