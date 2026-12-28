import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ToEndIcon } from './ToEndIcon';

describe('ToEndIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<ToEndIcon className="icon" />);
    expect(container).toMatchSnapshot();
  });
});
