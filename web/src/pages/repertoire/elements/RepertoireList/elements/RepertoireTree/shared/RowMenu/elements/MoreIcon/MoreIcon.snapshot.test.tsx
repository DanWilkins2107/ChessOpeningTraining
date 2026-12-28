import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoreIcon } from './MoreIcon';

describe('MoreIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<MoreIcon />);
    expect(container).toMatchSnapshot();
  });
});
