import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DragHandle } from './DragHandle';

describe('DragHandle', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <DragHandle item={{ id: 'c3d4', kind: 'move_tree' }} />,
    );
    expect(container).toMatchSnapshot();
  });
});
