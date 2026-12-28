import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FolderTreeRow } from './FolderTreeRow';

describe('FolderTreeRow', () => {
  it.each([undefined, true])('matches snapshot when open is %s', (open) => {
    const { container } = render(
      <FolderTreeRow
        item={{ id: 'a4f1', kind: 'folder' }}
        open={open}
        actions="Actions"
      >
        London
      </FolderTreeRow>,
    );
    expect(container).toMatchSnapshot();
  });
});
