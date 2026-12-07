import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveTreePanel } from './MoveTreePanel';

describe('MoveTreePanel', () => {
  it('matches snapshot', () => {
    const { container } = render(<MoveTreePanel />);
    expect(container).toMatchSnapshot();
  });
});
