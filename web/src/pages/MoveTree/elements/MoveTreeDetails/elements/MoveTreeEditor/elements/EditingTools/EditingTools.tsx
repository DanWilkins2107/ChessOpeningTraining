import { useId, type RefObject } from 'react';
import { CommentBox } from './elements/CommentBox/CommentBox';
import { DeleteIcon } from './elements/DeleteIcon/DeleteIcon';
import { EditingToolsToggle } from './elements/EditingToolsToggle/EditingToolsToggle';
import { MainLineIcon } from './elements/MainLineIcon/MainLineIcon';
import { PromoteIcon } from './elements/PromoteIcon/PromoteIcon';
import { ToolButton } from './elements/ToolButton/ToolButton';
import './EditingTools.css';

type EditingToolsProps = {
  open: boolean;
  onToggle: () => void;
  line: string[];
  comment: string;
  onComment: (text: string) => void;
  commentRef: RefObject<HTMLTextAreaElement | null>;
};

export function EditingTools({
  open,
  onToggle,
  line,
  comment,
  onComment,
  commentRef,
}: EditingToolsProps) {
  const headingId = useId();

  return (
    <section className="editing-tools" aria-labelledby={headingId}>
      <h2 id={headingId} className="editing-tools-heading">
        <EditingToolsToggle open={open} onToggle={onToggle} />
      </h2>
      {open && (
        <>
          <div className="editing-tools-buttons">
            <ToolButton icon={MainLineIcon} disabled>
              Make main line
            </ToolButton>
            <ToolButton icon={PromoteIcon} disabled>
              Promote
            </ToolButton>
            <ToolButton icon={DeleteIcon} disabled danger>
              Delete
            </ToolButton>
          </div>
          <CommentBox
            key={line.join(' ')}
            line={line}
            comment={comment}
            onComment={onComment}
            inputRef={commentRef}
          />
        </>
      )}
    </section>
  );
}
