import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveTreesCardLoading } from './MoveTreesCardLoading';

describe('MoveTreesCardLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(<MoveTreesCardLoading />);
    expect(container).toMatchSnapshot();
  });
});
