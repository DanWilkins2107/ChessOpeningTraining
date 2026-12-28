import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TreeDragContext } from '../../shared/TreeDragContext/TreeDragContext';
import { TopLevelDrop } from './TopLevelDrop';

describe('TopLevelDrop', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <TreeDragContext
        value={{
          drag: { id: 'c3d4', kind: 'move_tree' },
          drop: null,
          handleProps: () => ({}),
        }}
      >
        <ul>
          <TopLevelDrop />
        </ul>
      </TreeDragContext>,
    );
    expect(container).toMatchSnapshot();
  });
});
