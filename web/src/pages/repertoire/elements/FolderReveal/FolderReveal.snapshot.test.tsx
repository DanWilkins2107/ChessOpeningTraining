import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FolderReveal } from './FolderReveal';

describe('FolderReveal', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <FolderReveal open>
        <p>Inside</p>
      </FolderReveal>,
    );
    expect(container).toMatchSnapshot();
  });
});
