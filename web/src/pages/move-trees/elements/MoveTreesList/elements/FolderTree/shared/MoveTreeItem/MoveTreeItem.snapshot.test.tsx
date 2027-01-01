import { FolderTreeRowsProvider } from '../../elements/FolderTreeRowsProvider/FolderTreeRowsProvider';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { buildMoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { MoveTreeItem } from './MoveTreeItem';

describe('MoveTreeItem', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <FolderTreeRowsProvider folders={[]} trees={[]}>
        <ul>
          <MoveTreeItem
            refetch={() => Promise.resolve()}
            moveTree={buildMoveTreeSummary({
              id: 'e5f6',
              name: 'Sicilian',
              side: 'black',
            })}
          />
        </ul>
      </FolderTreeRowsProvider>,
      { wrapper: MemoryRouter },
    );
    expect(container).toMatchSnapshot();
  });
});
