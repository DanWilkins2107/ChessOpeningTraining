import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NewMoveTreeIcon } from './NewMoveTreeIcon';

describe('NewMoveTreeIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<NewMoveTreeIcon />);
    expect(container).toMatchSnapshot();
  });
});
