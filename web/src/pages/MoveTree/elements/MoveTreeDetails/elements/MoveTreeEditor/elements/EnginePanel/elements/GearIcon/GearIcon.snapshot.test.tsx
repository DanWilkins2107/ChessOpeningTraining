import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GearIcon } from './GearIcon';

describe('GearIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<GearIcon />);
    expect(container).toMatchSnapshot();
  });
});
