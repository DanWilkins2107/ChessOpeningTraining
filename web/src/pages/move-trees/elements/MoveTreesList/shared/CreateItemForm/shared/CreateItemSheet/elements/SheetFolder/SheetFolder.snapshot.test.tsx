import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SheetFolder } from './SheetFolder';

describe('SheetFolder', () => {
  it('matches snapshot', () => {
    const { container } = render(<SheetFolder id="folder" name="London" />);
    expect(container).toMatchSnapshot();
  });
});
