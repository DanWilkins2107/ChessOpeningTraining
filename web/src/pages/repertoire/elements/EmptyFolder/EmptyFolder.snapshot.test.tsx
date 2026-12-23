import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyFolder } from './EmptyFolder';

describe('EmptyFolder', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ul>
        <EmptyFolder folderId="a4f1" />
      </ul>,
    );
    expect(container).toMatchSnapshot();
  });
});
