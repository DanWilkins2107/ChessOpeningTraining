import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { FolderTreeRowsProvider } from './FolderTreeRowsProvider';

it('matches snapshot', () => {
  const { container } = render(
    <FolderTreeRowsProvider folders={[]} trees={[]}>
      <ul />
    </FolderTreeRowsProvider>,
  );
  expect(container).toMatchSnapshot();
});
