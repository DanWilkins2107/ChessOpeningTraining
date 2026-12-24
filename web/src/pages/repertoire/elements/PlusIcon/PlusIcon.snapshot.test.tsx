import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PlusIcon } from './PlusIcon';

describe('PlusIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<PlusIcon />);
    expect(container).toMatchSnapshot();
  });
});
