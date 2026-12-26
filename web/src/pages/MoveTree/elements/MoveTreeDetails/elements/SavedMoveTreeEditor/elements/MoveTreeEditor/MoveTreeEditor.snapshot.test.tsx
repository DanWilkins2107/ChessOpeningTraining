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
          name="Italian"
          side="white"
          startFen={null}
          folderId={null}
          refetch={() => Promise.resolve()}
        />,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
