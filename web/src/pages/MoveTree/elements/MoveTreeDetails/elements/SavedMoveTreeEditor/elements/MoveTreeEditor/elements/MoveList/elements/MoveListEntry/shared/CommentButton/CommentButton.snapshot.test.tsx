import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { CommentButton } from './CommentButton';

it('renders a comment that cannot be edited', () => {
  const { container } = render(
    <CommentButton
      move={{ san: 'e4', line: ['e4'], label: '1. e4', comment: 'Centre' }}
    />,
  );
  expect(container).toMatchSnapshot();
});
