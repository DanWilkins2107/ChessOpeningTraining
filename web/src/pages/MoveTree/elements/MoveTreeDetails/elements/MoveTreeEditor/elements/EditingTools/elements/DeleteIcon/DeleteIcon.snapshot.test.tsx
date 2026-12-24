import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DeleteIcon } from './DeleteIcon';

describe('DeleteIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<DeleteIcon className="icon" />);
    expect(container).toMatchSnapshot();
  });
});
