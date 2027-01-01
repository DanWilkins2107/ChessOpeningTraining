import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { FolderRowsProvider } from './FolderRowsProvider';

it('matches snapshot', () => {
  const { container } = render(
    <FolderRowsProvider folders={[]} trees={[]}>
      <ul />
    </FolderRowsProvider>,
  );
  expect(container).toMatchSnapshot();
});
