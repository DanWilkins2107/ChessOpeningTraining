import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveTreeLoading } from './MoveTreeLoading';

describe('MoveTreeLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(<MoveTreeLoading />);
    expect(container).toMatchSnapshot();
  });
});
