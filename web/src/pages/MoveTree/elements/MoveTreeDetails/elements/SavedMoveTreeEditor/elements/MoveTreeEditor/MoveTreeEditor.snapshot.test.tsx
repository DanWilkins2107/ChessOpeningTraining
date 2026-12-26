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
          saved={{ moves: [], version: 0 }}
          save={() => Promise.resolve(1)}
          fetchVersion={() => Promise.resolve(0)}
        />,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
