import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NewFolderIcon } from './NewFolderIcon';

describe('NewFolderIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<NewFolderIcon />);
    expect(container).toMatchSnapshot();
  });
});
