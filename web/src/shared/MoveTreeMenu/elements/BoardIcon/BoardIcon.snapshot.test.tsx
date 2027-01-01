import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BoardIcon } from './BoardIcon';

describe('BoardIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<BoardIcon />);
    expect(container).toMatchSnapshot();
  });
});
