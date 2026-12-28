import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveNavButtons } from './MoveNavButtons';

describe('MoveNavButtons', () => {
  it('matches snapshot', () => {
    const { container } = render(<MoveNavButtons />);
    expect(container).toMatchSnapshot();
  });
});
