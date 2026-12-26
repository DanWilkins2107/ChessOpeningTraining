import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../tests-shared/withQueryClient';
import { withDataRouter } from '../../../../../../tests-shared/withDataRouter';
import { MoveTreeEditor } from './MoveTreeEditor';

describe('MoveTreeEditor', () => {
  it('matches snapshot', () => {
    const { element } = withDataRouter(
      <MoveTreeEditor
        title={{
          id: 'e5f6',
          name: 'Italian',
          refetch: () => Promise.resolve(),
        }}
        side="white"
        saved={{ moves: [], version: 0 }}
        save={() => Promise.resolve(1)}
      />,
    );
    const { container } = render(withQueryClient(element));
    expect(container).toMatchSnapshot();
  });
});
