import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PencilIcon } from './PencilIcon';

describe('PencilIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<PencilIcon />);
    expect(container).toMatchSnapshot();
  });
});
