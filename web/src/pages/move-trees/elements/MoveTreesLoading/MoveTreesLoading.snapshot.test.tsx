import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveTreesLoading } from './MoveTreesLoading';

describe('MoveTreesLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(<MoveTreesLoading />);
    expect(container).toMatchSnapshot();
  });
});
