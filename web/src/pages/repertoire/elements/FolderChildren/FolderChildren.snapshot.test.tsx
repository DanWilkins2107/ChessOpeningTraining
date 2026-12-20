import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { FolderChildren } from './FolderChildren';

describe('FolderChildren', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <FolderChildren
        id="kids"
        moveTrees={[
          { id: 'e5f6', name: 'Jobava', side: 'white', folder_id: 'a4f1' },
        ]}
      />,
      { wrapper: MemoryRouter },
    );
    expect(container).toMatchSnapshot();
  });
});
