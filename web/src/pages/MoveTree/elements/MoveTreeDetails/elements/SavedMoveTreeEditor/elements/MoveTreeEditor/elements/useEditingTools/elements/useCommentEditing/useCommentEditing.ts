import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { goToLine } from '../../../../shared/goToLine/goToLine';
import type { SetEditorState } from '../../../../shared/SetEditorState/SetEditorState';

export function useCommentEditing(setState: SetEditorState, locked: boolean) {
  const [toolsOpen, setToolsOpen] = useState(false);
  const commentInput = useRef<HTMLTextAreaElement>(null);

  const editComment = (to: string[]) => {
    // The box has to be on the page before it can take the focus.
    flushSync(() => {
      setState((current) => goToLine(current, to));
      setToolsOpen(true);
    });
    const input = commentInput.current!;
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  };

  return {
    toolsOpen,
    toggleTools: () => setToolsOpen(!toolsOpen),
    commentInput,
    editComment: locked ? undefined : editComment,
  };
}
