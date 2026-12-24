import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { buildRepertoireFolder } from '../../../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from '../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { FolderItem } from './FolderItem';

describe('FolderItem', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ul>
        <FolderItem
          folder={buildRepertoireFolder({ id: 'a4f1', name: 'London' })}
          moveTrees={[]}
        />
      </ul>,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot when expanded', () => {
    const { container } = render(
      <ul>
        <FolderItem
          folder={buildRepertoireFolder({ id: 'a4f1', name: 'London' })}
          moveTrees={[
            buildRepertoireMoveTree({
              id: 'e5f6',
              name: 'Jobava',
              folder_id: 'a4f1',
            }),
          ]}
        />
      </ul>,
      { wrapper: MemoryRouter },
    );
    fireEvent.click(screen.getByRole('button', { name: 'London' }));
    expect(container).toMatchSnapshot();
  });
});
