import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FolderActions } from './FolderActions';

describe('FolderActions', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <FolderActions
        folderName="London"
        expanded
        naming="folder"
        editJustClosed={false}
        onToggle={() => {}}
        onOpenNaming={() => {}}
        onEdit={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
