import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../../../../../tests-shared/withQueryClient';
import { ConfirmDeleteFolder } from './ConfirmDeleteFolder';

describe('ConfirmDeleteFolder', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <ConfirmDeleteFolder
          id="a4f1"
          name="London"
          contents="2 subfolders and 1 move tree"
          onDeleted={() => Promise.resolve()}
          onClose={() => {}}
        />,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
