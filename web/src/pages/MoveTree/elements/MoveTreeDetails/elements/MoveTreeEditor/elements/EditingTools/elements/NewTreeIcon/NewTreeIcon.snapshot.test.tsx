import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NewTreeIcon } from './NewTreeIcon';

describe('NewTreeIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<NewTreeIcon className="icon" />);
    expect(container).toMatchSnapshot();
  });
});
