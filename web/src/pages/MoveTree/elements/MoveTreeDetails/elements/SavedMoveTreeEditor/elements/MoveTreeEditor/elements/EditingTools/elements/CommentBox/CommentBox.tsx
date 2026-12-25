import { useId, useState, type RefObject } from 'react';
import { ErrorMessage } from '../../../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { maxCommentLength } from '../../../../../../../../../../../../shared/maxCommentLength/maxCommentLength';
import { moveNumberText } from '../../../../shared/moveNumberText/moveNumberText';
import './CommentBox.css';

type CommentBoxProps = {
  line: string[];
  comment: string;
  onComment: (text: string) => void;
  inputRef?: RefObject<HTMLTextAreaElement | null>;
};

// Give it a key per move: it keeps its own text, as a blank comment isn't kept
// in the tree.
export function CommentBox({
  line,
  comment,
  onComment,
  inputRef,
}: CommentBoxProps) {
  const id = useId();
  const [text, setText] = useState(comment);
  const san = line.at(-1);

  return (
    <div className="comment-box">
      <label className="comment-box-label" htmlFor={id}>
        {san
          ? `Comment on ${moveNumberText(line.length - 1)} ${san}`
          : 'Comment'}
      </label>
      <textarea
        id={id}
        ref={inputRef}
        className="comment-box-input"
        rows={3}
        maxLength={maxCommentLength}
        disabled={!san}
        placeholder={san ? 'Add a comment…' : 'Pick a move to comment on it'}
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          onComment(event.target.value);
        }}
      />
      {text.length >= maxCommentLength && (
        <ErrorMessage>
          {`Comments can be at most ${maxCommentLength} characters`}
        </ErrorMessage>
      )}
    </div>
  );
}
