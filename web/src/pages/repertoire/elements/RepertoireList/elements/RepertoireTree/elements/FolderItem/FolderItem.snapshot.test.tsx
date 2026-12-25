import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { buildRepertoireFolder } from '../../../../../../../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from '../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { FolderItem } from './FolderItem';

const londonRow = buildRepertoireFolder({ id: 'a4f1', name: 'London' });

describe('FolderItem', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ul>
        <FolderItem
          folder={londonRow}
          folders={[londonRow]}
          moveTrees={[]}
          refetch={() => Promise.resolve()}
        />
      </ul>,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot when expanded', () => {
    const { container } = render(
      <ul>
        <FolderItem
          folder={londonRow}
          folders={[
            londonRow,
            buildRepertoireFolder({
              id: 'b2c3',
              name: 'Sidelines',
              parent_id: 'a4f1',
            }),
          ]}
          moveTrees={[
            buildRepertoireMoveTree({
              id: 'e5f6',
              name: 'Jobava',
              folder_id: 'a4f1',
            }),
          ]}
          refetch={() => Promise.resolve()}
        />
      </ul>,
      { wrapper: MemoryRouter },
    );
    fireEvent.click(screen.getByRole('button', { name: 'London' }));
    expect(container).toMatchSnapshot();
  });
});
