import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ForwardIcon } from './ForwardIcon';

describe('ForwardIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<ForwardIcon className="icon" />);
    expect(container).toMatchSnapshot();
  });
});
