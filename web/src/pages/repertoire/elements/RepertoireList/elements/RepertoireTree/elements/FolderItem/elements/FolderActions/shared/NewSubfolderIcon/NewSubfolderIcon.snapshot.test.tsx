import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NewSubfolderIcon } from './NewSubfolderIcon';

describe('NewSubfolderIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<NewSubfolderIcon />);
    expect(container).toMatchSnapshot();
  });
});
