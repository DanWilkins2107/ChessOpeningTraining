import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ChevronIcon } from './ChevronIcon';

describe('ChevronIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<ChevronIcon className="icon" />);
    expect(container).toMatchSnapshot();
  });
});
