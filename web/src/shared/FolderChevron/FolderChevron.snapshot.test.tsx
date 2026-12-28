import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FolderChevron } from './FolderChevron';

describe('FolderChevron', () => {
  it('matches snapshot', () => {
    const { container } = render(<FolderChevron open={false} />);
    expect(container).toMatchSnapshot();
  });
});
