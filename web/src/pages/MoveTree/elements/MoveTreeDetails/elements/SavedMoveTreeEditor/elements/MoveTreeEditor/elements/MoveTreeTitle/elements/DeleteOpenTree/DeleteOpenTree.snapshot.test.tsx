import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../../../../../tests-shared/withQueryClient';
import { withDataRouter } from '../../../../../../../../../../tests-shared/withDataRouter';
import { DeleteOpenTree } from './DeleteOpenTree';

describe('DeleteOpenTree', () => {
  it('matches snapshot', () => {
    const { element } = withDataRouter(
      <DeleteOpenTree
        id="e5f6"
        name="Italian"
        stopCountingAsUnsaved={() => {}}
        onClose={() => {}}
      />,
    );
    const { container } = render(withQueryClient(element));
    expect(container).toMatchSnapshot();
  });
});
