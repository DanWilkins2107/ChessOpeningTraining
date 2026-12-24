import { useId, useState, type RefObject } from 'react';
import './CommentBox.css';

const MAX_LENGTH = 1000;
const COUNT_FROM = 900;

type CommentBoxProps = {
  line: string[];
  comment: string;
  onComment: (text: string) => void;
  inputRef: RefObject<HTMLTextAreaElement | null>;
};

export function CommentBox({
  line,
  comment,
  onComment,
  inputRef,
}: CommentBoxProps) {
  const id = useId();
  const [text, setText] = useState(comment);
  const ply = line.length - 1;
  const move =
    ply < 0
      ? null
      : `${Math.floor(ply / 2) + 1}${ply % 2 === 0 ? '.' : '...'} ${line[ply]}`;

  return (
    <div className="comment-box">
      <label className="comment-box-label" htmlFor={id}>
        <span>{move ? `Comment on ${move}` : 'Comment'}</span>
        {text.length >= COUNT_FROM && (
          <span className="comment-box-count">
            {text.length}/{MAX_LENGTH}
          </span>
        )}
      </label>
      <textarea
        id={id}
        ref={inputRef}
        className="comment-box-input"
        rows={3}
        maxLength={MAX_LENGTH}
        disabled={!move}
        placeholder={move ? 'Add a comment…' : 'Pick a move to comment on it'}
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          onComment(event.target.value);
        }}
      />
    </div>
  );
}
