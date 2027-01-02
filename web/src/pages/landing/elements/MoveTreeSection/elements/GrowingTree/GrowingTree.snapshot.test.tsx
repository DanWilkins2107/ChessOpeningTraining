import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GrowingTree } from './GrowingTree';

describe('GrowingTree', () => {
  it('matches snapshot part way through growing', () => {
    const { container } = render(
      <GrowingTree
        movesInTree={6}
        lineIndexes={[0, 1, 2, 5]}
        finished={false}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
