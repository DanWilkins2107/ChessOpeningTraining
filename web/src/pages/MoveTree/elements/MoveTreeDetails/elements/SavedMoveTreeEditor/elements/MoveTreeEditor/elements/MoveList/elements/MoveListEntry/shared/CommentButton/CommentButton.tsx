import { useContext } from 'react';
import type { ListedMove } from '../../../../shared/ListedMove/ListedMove';
import { MoveListContext } from '../../../../shared/MoveListContext/MoveListContext';
import './CommentButton.css';

type CommentButtonProps = { move: ListedMove };

export function CommentButton({
  move: { line, label, comment },
}: CommentButtonProps) {
  const { editComment, canEditComments } = useContext(MoveListContext);
  return (
    <button
      type="button"
      className="move-list-comment"
      aria-label={`Edit comment on ${label}: ${comment}`}
      aria-disabled={canEditComments ? undefined : true}
      onClick={() => editComment(line)}
    >
      {comment}
    </button>
  );
}
