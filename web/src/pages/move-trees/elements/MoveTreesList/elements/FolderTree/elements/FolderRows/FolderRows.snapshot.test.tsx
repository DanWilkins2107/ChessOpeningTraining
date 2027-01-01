import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { FolderRows } from './FolderRows';

it('matches snapshot', () => {
  const { container } = render(
    <FolderRows folders={[]} trees={[]}>
      <ul />
    </FolderRows>,
  );
  expect(container).toMatchSnapshot();
});
