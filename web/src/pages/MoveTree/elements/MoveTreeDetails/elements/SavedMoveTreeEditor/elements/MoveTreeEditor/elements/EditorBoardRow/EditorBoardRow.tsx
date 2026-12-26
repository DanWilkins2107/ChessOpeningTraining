import type { ReactNode } from 'react';
import './EditorBoardRow.css';

type EditorBoardRowProps = { children: ReactNode };

export function EditorBoardRow({ children }: EditorBoardRowProps) {
  return (
    <div className="editor-board-row">
      <div className="editor-board-row-squares">{children}</div>
    </div>
  );
}
