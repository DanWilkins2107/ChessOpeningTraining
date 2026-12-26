import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../tests-shared/withQueryClient';
import { MoveTreeEditor } from './MoveTreeEditor';

describe('MoveTreeEditor', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <MoveTreeEditor
          title={{
            id: 'e5f6',
            name: 'Italian',
            refetch: () => Promise.resolve(),
          }}
          side="white"
          moves={[]}
        />,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
