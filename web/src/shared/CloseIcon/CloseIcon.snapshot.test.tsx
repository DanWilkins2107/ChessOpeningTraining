import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CloseIcon } from './CloseIcon';

describe('CloseIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<CloseIcon />);
    expect(container).toMatchSnapshot();
  });
});
