import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TreeDragProvider } from './TreeDragProvider';

describe('TreeDragProvider', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <TreeDragProvider onDrop={() => {}}>
        <p>Rows</p>
      </TreeDragProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
