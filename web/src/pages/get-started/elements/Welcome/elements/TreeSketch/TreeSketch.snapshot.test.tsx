import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TreeSketch } from './TreeSketch';

describe('TreeSketch', () => {
  it('matches snapshot', () => {
    const { container } = render(<TreeSketch />);
    expect(container).toMatchSnapshot();
  });
});
