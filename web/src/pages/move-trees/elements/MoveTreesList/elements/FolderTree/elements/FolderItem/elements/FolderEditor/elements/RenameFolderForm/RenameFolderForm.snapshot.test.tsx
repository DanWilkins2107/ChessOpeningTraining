import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../../../../../tests-shared/withQueryClient';
import { RenameFolderForm } from './RenameFolderForm';

describe('RenameFolderForm', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <RenameFolderForm
          id="a4f1"
          name="London"
          expanded
          onRenamed={() => Promise.resolve()}
          onClose={() => {}}
        />,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
