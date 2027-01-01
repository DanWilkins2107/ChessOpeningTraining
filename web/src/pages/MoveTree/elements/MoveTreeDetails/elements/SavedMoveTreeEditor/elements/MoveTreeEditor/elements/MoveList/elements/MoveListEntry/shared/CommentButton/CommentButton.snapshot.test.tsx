import { renderInMoveList } from '../../../../../../../../../../../../tests-shared/renderInMoveList';
import { expect, it } from 'vitest';
import { CommentButton } from './CommentButton';

it('renders a comment that cannot be edited', () => {
  const { container } = renderInMoveList(
    <CommentButton
      move={{ san: 'e4', line: ['e4'], label: '1. e4', comment: 'Centre' }}
    />,
  );
  expect(container).toMatchSnapshot();
});
