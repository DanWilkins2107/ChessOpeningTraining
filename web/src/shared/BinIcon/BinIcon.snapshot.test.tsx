import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BinIcon } from './BinIcon';

describe('BinIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<BinIcon />);
    expect(container).toMatchSnapshot();
  });
});
