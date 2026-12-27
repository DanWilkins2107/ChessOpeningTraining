import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DevicesIcon } from './DevicesIcon';

describe('DevicesIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<DevicesIcon className="icon" />);
    expect(container).toMatchSnapshot();
  });
});
