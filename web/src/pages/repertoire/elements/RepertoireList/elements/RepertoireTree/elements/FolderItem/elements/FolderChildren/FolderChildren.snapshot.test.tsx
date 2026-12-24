import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FolderChildren } from './FolderChildren';

describe('FolderChildren', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <FolderChildren id="kids" folderId="a4f1">
        <li>Jobava</li>
      </FolderChildren>,
    );
    expect(container).toMatchSnapshot();
  });
});
