import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../tests-shared/withQueryClient';
import { MoveTreeEditor } from './MoveTreeEditor';

describe('MoveTreeEditor', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <MoveTreeEditor
          name="Italian"
          side="white"
          startFen={null}
          folderId={null}
        />,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
