import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { buildRepertoireMoveTree } from '../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { MoveTreeItem } from './MoveTreeItem';

describe('MoveTreeItem', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ul>
        <MoveTreeItem
          refetch={() => Promise.resolve()}
          moveTree={buildRepertoireMoveTree({
            id: 'e5f6',
            name: 'Sicilian',
            side: 'black',
          })}
        />
      </ul>,
      { wrapper: MemoryRouter },
    );
    expect(container).toMatchSnapshot();
  });
});
