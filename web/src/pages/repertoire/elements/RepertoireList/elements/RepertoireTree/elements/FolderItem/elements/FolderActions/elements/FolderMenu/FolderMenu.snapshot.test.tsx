import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FolderMenu } from './FolderMenu';

describe('FolderMenu', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <FolderMenu
        folderName="London"
        focus={false}
        onCreate={() => {}}
        onRename={() => {}}
        onDelete={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
