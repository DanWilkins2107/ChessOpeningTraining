import { useState } from 'react';

// The text as typed, going back to the saved comment when an edit is undone.
export function useCommentText(comment: string) {
  const [text, setText] = useState(comment);
  const [lastComment, setLastComment] = useState(comment);

  // Typing changes the text and the comment together, so a comment that
  // differs from the text was undone. Blank text counts as no comment.
  if (comment !== lastComment) {
    setLastComment(comment);
    if (comment !== (text.trim() ? text : '')) setText(comment);
  }

  return [text, setText] as const;
}
