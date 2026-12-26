import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../tests-shared/withQueryClient';
import { RenameMoveTreeForm } from './RenameMoveTreeForm';

describe('RenameMoveTreeForm', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <RenameMoveTreeForm
          id="e5f6"
          name="Italian"
          side="black"
          onRenamed={() => Promise.resolve()}
          onClose={() => {}}
        />,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
