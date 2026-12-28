import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveTreesCard } from './MoveTreesCard';

describe('MoveTreesCard', () => {
  it('matches snapshot', () => {
    const { container } = render(<MoveTreesCard>Contents</MoveTreesCard>);
    expect(container).toMatchSnapshot();
  });
});
