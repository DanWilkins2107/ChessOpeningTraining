import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../tests-shared/withQueryClient';
import { ConfirmDelete } from './ConfirmDelete';

describe('ConfirmDelete', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <ConfirmDelete
          table="folders"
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
