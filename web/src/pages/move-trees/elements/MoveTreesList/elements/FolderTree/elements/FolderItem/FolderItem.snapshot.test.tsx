import { FolderTreeRowsProvider } from '../FolderTreeRowsProvider/FolderTreeRowsProvider';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { buildMoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder.builder.test';
import { buildMoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { FolderItem } from './FolderItem';

const londonRow = buildMoveTreeFolder({ id: 'a4f1', name: 'London' });

describe('FolderItem', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <FolderTreeRowsProvider folders={[]} trees={[]}>
        <ul>
          <FolderItem
            folder={londonRow}
            folders={[londonRow]}
            moveTrees={[]}
            refetch={() => Promise.resolve()}
          />
        </ul>
      </FolderTreeRowsProvider>,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot when expanded', () => {
    const { container } = render(
      <FolderTreeRowsProvider folders={[]} trees={[]}>
        <ul>
          <FolderItem
            folder={londonRow}
            folders={[
              londonRow,
              buildMoveTreeFolder({
                id: 'b2c3',
                name: 'Sidelines',
                parent_id: 'a4f1',
              }),
            ]}
            moveTrees={[
              buildMoveTreeSummary({
                id: 'e5f6',
                name: 'Jobava',
                folder_id: 'a4f1',
              }),
            ]}
            refetch={() => Promise.resolve()}
          />
        </ul>
      </FolderTreeRowsProvider>,
      { wrapper: MemoryRouter },
    );
    fireEvent.click(screen.getByRole('button', { name: 'London' }));
    expect(container).toMatchSnapshot();
  });
});
