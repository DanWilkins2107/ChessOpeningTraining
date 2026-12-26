import type { ReactNode, RefObject } from 'react';
import './EditorBoardRow.css';

type EditorBoardRowProps = {
  focusRef?: RefObject<HTMLDivElement | null>;
  children: ReactNode;
};

export function EditorBoardRow({ focusRef, children }: EditorBoardRowProps) {
  return (
    <div className="editor-board-row">
      <div
        ref={focusRef}
        role="group"
        aria-label="Board"
        tabIndex={-1}
        className="editor-board-row-squares"
      >
        {children}
      </div>
    </div>
  );
}
