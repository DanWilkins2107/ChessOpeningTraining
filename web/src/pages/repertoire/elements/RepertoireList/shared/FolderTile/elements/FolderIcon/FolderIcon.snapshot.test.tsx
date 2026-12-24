import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FolderIcon } from './FolderIcon';

describe('FolderIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<FolderIcon />);
    expect(container).toMatchSnapshot();
  });
});
