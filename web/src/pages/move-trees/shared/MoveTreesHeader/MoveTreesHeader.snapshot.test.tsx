import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveTreesHeader } from './MoveTreesHeader';

describe('MoveTreesHeader', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MoveTreesHeader>
        <button type="button">Action</button>
      </MoveTreesHeader>,
    );
    expect(container).toMatchSnapshot();
  });
});
