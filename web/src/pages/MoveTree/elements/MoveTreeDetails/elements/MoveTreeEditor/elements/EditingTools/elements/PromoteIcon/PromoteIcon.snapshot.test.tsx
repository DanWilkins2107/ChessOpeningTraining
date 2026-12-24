import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PromoteIcon } from './PromoteIcon';

describe('PromoteIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<PromoteIcon className="icon" />);
    expect(container).toMatchSnapshot();
  });
});
