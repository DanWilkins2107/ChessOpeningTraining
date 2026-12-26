import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../tests-shared/withQueryClient';
import { SavedMoveTreeEditor } from './SavedMoveTreeEditor';

describe('SavedMoveTreeEditor', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <SavedMoveTreeEditor
          id="e5f6"
          moveTree={{
            name: 'Italian',
            side: 'white',
            start_fen: null,
            folder_id: null,
          }}
          refetch={() => Promise.resolve()}
        />,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
