import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BackIcon } from './BackIcon';

describe('BackIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<BackIcon className="icon" />);
    expect(container).toMatchSnapshot();
  });
});
