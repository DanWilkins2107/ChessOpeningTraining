import type { InlineToken } from '../../../../shared/InlineToken/InlineToken';
import { CommentButton } from '../../shared/CommentButton/CommentButton';
import { MoveButton } from '../../shared/MoveButton/MoveButton';
import './InlineTokenText.css';

type InlineTokenTextProps = { token: InlineToken };

export function InlineTokenText({ token }: InlineTokenTextProps) {
  switch (token.kind) {
    case 'move':
      return (
        <span>
          <MoveButton move={token.move} />
        </span>
      );
    case 'comment':
      return (
        <span>
          <CommentButton move={token.move} />
        </span>
      );
    case 'number':
      return <span className="move-list-inline-number">{token.text}</span>;
    case 'openBracket':
      return <span className="move-list-paren move-list-paren-open">(</span>;
    case 'closeBracket':
      return <span className="move-list-paren">)</span>;
  }
}
