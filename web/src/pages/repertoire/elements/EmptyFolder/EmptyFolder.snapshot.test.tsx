import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyFolder } from './EmptyFolder';

describe('EmptyFolder', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ul>
        <EmptyFolder />
      </ul>,
    );
    expect(container).toMatchSnapshot();
  });
});
