import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DragHandleIcon } from './DragHandleIcon';

describe('DragHandleIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<DragHandleIcon />);
    expect(container).toMatchSnapshot();
  });
});
