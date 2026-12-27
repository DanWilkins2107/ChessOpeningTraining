import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../tests-shared/withQueryClient';
import { MoveTreeEditor } from './MoveTreeEditor';

describe('MoveTreeEditor', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <MoveTreeEditor
          id="e5f6"
          moveTree={{
            name: 'Italian',
            side: 'white',
            start_fen: null,
            folder_id: null,
          }}
          saved={{ moves: [], version: 0 }}
          save={() => Promise.resolve(1)}
          fetchVersion={() => Promise.resolve(0)}
          refetch={() => Promise.resolve()}
        />,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
