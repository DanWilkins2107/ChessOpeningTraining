import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CommentBox } from './CommentBox';

describe('CommentBox', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <CommentBox
        line={['e4', 'e5']}
        comment="The classical reply"
        onComment={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
