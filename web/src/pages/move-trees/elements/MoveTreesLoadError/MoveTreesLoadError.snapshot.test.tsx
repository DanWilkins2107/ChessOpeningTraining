import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveTreesLoadError } from './MoveTreesLoadError';

describe('MoveTreesLoadError', () => {
  it('matches snapshot', () => {
    const { container } = render(<MoveTreesLoadError />);
    expect(container).toMatchSnapshot();
  });
});
