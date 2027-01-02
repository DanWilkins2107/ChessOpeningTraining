import { useId, useState, type RefObject } from 'react';
import { ErrorMessage } from '../../../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { maxCommentLength } from '../../../../../../../../../../../../shared/maxCommentLength/maxCommentLength';
import { firstPly } from '../../../../../../../../../../../../shared/firstPly/firstPly';
import { moveNumberText } from '../../../../../../../../../../../../shared/moveNumberText/moveNumberText';
import type { MovesCap } from '../../../../shared/MovesCap/MovesCap';
import './CommentBox.css';

type CommentBoxProps = {
  line: string[];
  startFen?: string | null;
  comment: string;
  // Returns the cap the comment would break, if it was refused.
  onComment: (text: string) => MovesCap | void;
  inputRef?: RefObject<HTMLTextAreaElement | null>;
};

export function CommentBox({
  line,
  startFen,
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
          ? `Comment on ${moveNumberText(firstPly(startFen) + line.length - 1)} ${san}`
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
          const refused = onComment(event.target.value);
          if (!refused) setText(event.target.value);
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
