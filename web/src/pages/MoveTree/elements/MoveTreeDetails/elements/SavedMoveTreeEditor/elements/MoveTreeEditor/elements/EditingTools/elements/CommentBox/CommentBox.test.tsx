import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { BLACK_MOVE_4_FEN } from '../../../../../../../../../../../../tests-shared/startPosition';
import { CommentBox } from './CommentBox';

const renderBox = (line: string[], comment = '') => {
  const onComment = vi.fn();
  render(<CommentBox line={line} comment={comment} onComment={onComment} />);
  return onComment;
};

const box = () => screen.getByRole('textbox');

it('shows the comment, named after its move', () => {
  renderBox(['e4', 'c5'], 'The Sicilian');

  expect(box()).toHaveAccessibleName('Comment on 1... c5');
  expect(box()).toHaveValue('The Sicilian');
});

it('numbers the move on from the start FEN', () => {
  render(
    <CommentBox
      line={['Nf6']}
      startFen={BLACK_MOVE_4_FEN}
      comment=""
      onComment={() => {}}
    />,
  );

  expect(box()).toHaveAccessibleName('Comment on 4... Nf6');
});

it('reports what is typed', () => {
  const onComment = renderBox(['e4']);

  fireEvent.change(box(), { target: { value: 'Best by test' } });

  expect(box()).toHaveValue('Best by test');
  expect(onComment).toHaveBeenCalledExactlyOnceWith('Best by test');
});

it('keeps its text when the comment is refused', () => {
  const onComment = renderBox(['e4'], 'Best');
  onComment.mockReturnValue('size');

  fireEvent.change(box(), { target: { value: 'Best by test' } });

  expect(box()).toHaveValue('Best');
});

it('is greyed out at the start, where there is no move', () => {
  renderBox([]);

  expect(box()).toBeDisabled();
  expect(box()).toHaveAccessibleName('Comment');
  expect(box()).toHaveAttribute('placeholder', 'Pick a move to comment on it');
});

it('shows the limit only once the comment reaches it', () => {
  // Given a comment one character short of the limit, with nothing said
  renderBox(['e4'], 'a'.repeat(999));
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();

  // When the last character is typed
  fireEvent.change(box(), { target: { value: 'a'.repeat(1000) } });

  // Then the limit is shown, and the box takes no more
  expect(screen.getByRole('alert')).toHaveTextContent(
    'Comments can be at most 1000 characters',
  );
  expect(box()).toHaveAttribute('maxlength', '1000');

  // And it goes once there is room again
  fireEvent.change(box(), { target: { value: 'a'.repeat(999) } });
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});
