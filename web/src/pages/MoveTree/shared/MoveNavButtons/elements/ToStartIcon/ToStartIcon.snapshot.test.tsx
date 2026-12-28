import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ToStartIcon } from './ToStartIcon';

describe('ToStartIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<ToStartIcon className="icon" />);
    expect(container).toMatchSnapshot();
  });
});
