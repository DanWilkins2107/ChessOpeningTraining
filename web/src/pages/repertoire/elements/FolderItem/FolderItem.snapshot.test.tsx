import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { FolderItem } from './FolderItem';

describe('FolderItem', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ul>
        <FolderItem
          folder={{ id: 'a4f1', name: 'London', parent_id: null }}
          moveTrees={[]}
        />
      </ul>,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot when expanded', () => {
    const { container } = render(
      <ul>
        <FolderItem
          folder={{ id: 'a4f1', name: 'London', parent_id: null }}
          moveTrees={[
            { id: 'e5f6', name: 'Jobava', side: 'white', folder_id: 'a4f1' },
          ]}
        />
      </ul>,
      { wrapper: MemoryRouter },
    );
    fireEvent.click(screen.getByRole('button', { name: 'London' }));
    expect(container).toMatchSnapshot();
  });
});
