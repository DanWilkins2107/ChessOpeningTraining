import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FolderChildren } from './FolderChildren';

describe('FolderChildren', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <FolderChildren id="kids">
        <li>Jobava</li>
      </FolderChildren>,
    );
    expect(container).toMatchSnapshot();
  });
});
