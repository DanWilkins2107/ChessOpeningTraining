import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FolderMenuItem } from './FolderMenuItem';

describe('FolderMenuItem', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <FolderMenuItem
        menuId="menu"
        label="Delete"
        icon="x"
        variant="danger"
        onClick={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
