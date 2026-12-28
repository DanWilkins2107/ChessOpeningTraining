import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyMoveTreesCard } from './EmptyMoveTreesCard';

describe('EmptyMoveTreesCard', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EmptyMoveTreesCard title="Nothing here">Actions</EmptyMoveTreesCard>,
    );
    expect(container).toMatchSnapshot();
  });
});
