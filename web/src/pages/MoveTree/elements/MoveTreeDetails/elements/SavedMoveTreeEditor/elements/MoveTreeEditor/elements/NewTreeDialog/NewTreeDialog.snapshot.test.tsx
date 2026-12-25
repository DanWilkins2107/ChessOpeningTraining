import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../../../tests-shared/withQueryClient';
import { NewTreeDialog } from './NewTreeDialog';

describe('NewTreeDialog', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <MemoryRouter>
          <NewTreeDialog
            treeName="Italian"
            side="white"
            folderId={null}
            line={['e4']}
            onClose={() => {}}
          />
        </MemoryRouter>,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
