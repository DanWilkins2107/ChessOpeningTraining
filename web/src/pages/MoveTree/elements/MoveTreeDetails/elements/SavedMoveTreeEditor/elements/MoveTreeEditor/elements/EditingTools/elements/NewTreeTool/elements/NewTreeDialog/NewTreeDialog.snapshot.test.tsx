import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../../../../../../../tests-shared/withQueryClient';
import { move } from '../../../../../../../../../../../../../../tests-shared/moveNode';
import { NewTreeDialog } from './NewTreeDialog';

describe('NewTreeDialog', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <MemoryRouter>
          <NewTreeDialog
            source={{
              name: 'Italian',
              side: 'white',
              startFen: null,
              folderId: null,
              moves: [move('e4')],
              line: ['e4'],
            }}
            onRemoveFromLastMoveOf={async () => 'saved'}
            onClose={() => {}}
          />
        </MemoryRouter>,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
